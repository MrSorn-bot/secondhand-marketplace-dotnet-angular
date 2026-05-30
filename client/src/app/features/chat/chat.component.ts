import { Component, OnInit, OnDestroy, inject, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ChatService } from '../../core/services/chat.service';
import { AccountService } from '../../core/services/account.service';
import { ImageHelper } from '../../shared/helper/image.helper';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './chat.component.html'
})
export class ChatComponent implements OnInit, OnDestroy, AfterViewChecked {
  private chatService = inject(ChatService);
  public accountService = inject(AccountService); 
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient); // ⭐️ Inject HTTP สำหรับเรียก CRUD

  @ViewChild('scrollMe') private myScrollContainer!: ElementRef;
  @ViewChild('fileInput') fileInput!: ElementRef; // ⭐️ อ้างอิงถึง input file

  chats: any[] = [];
  messages: any[] = [];
  activePartnerId: string | null = null;
  activePartnerName: string = '';
  
  activeProductId: number | null = null;
  activeProductName: string = '';
  activeProductImage: string = '';
  activeExchangeId: number | null = null;
  
  messageContent: string = '';
  currentUser: any;

  // ⭐️ ตัวแปรสำหรับฟีเจอร์ใหม่
  selectedFiles: File[] = [];
  imagePreviews: string[] = [];
  editingMessageId: number | null = null;

  ngOnInit(): void {
    this.currentUser = this.accountService.currentUser();
    this.loadMyChats();
    this.chatService.createHubConnection();

    this.chatService.messageThread$.subscribe(msgs => {
      this.messages = msgs;
    });
    this.route.queryParams.subscribe(params => {
      const partnerId = params['partnerId'];
      const partnerName = params['partnerName'];
      const productId = params['productId']; // ⭐️ ดักจับ id สินค้า

      const exchangeId = params['exchangeId'];
      const productName = params['productName'];
      const productImage = params['productImage'];

      if (partnerId && partnerName) {
        this.activePartnerId = partnerId;
        this.activePartnerName = partnerName;
        this.activeProductId = productId ? +productId : null;

        // ⭐️ ส่ง productId ไปดึงประวัติแชทด้วย
        this.chatService.getChatMessages(partnerId, this.activeProductId || undefined).subscribe({
          next: (msgs) => {
            this.chatService.updateMessageThread(msgs);
            const chatToUpdate = this.chats.find(c => c.partnerId === partnerId && c.productId === this.activeProductId);
            if (chatToUpdate) chatToUpdate.unreadCount = 0;
          }
        });
      }
    });
  }
getImageUrl(imageUrl: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(imageUrl);
  }

  // ⭐️ ฟังก์ชันหั่น URL รูปภาพด้วยคอมม่า
  splitImages(imageUrls: string): string[] {
    if (!imageUrls) return [];
    return imageUrls.split(',').filter(url => url.trim() !== '');
  }

  // ⭐️ ฟังก์ชันเลือกไฟล์หลายรูป
  onFileSelected(event: any) {
    const files: FileList = event.target.files;
    if (files && files.length > 0) {
      if (files.length > 5) {
        alert('ส่งได้สูงสุดครั้งละ 5 รูปครับ');
        return;
      }
      this.selectedFiles = Array.from(files);
      this.imagePreviews = [];

      for (let file of this.selectedFiles) {
        const reader = new FileReader();
        reader.onload = (e: any) => this.imagePreviews.push(e.target.result);
        reader.readAsDataURL(file);
      }
    }
  }

  removePreview(index: number) {
    this.selectedFiles.splice(index, 1);
    this.imagePreviews.splice(index, 1);
    if (this.selectedFiles.length === 0) {
      this.fileInput.nativeElement.value = '';
    }
  }

  // ⭐️ อัปเดตฟังก์ชันส่งให้ใช้ FormData
  sendMessage() {
    if (!this.activePartnerId || (this.messageContent.trim() === '' && this.selectedFiles.length === 0)) return;

    if (this.editingMessageId) {
      // ✏️ โหมดแก้ไขข้อความ
      this.http.put(`${environment.baseUrl}chat/message/${this.editingMessageId}`, `"${this.messageContent}"`, { headers: {'Content-Type': 'application/json'}})
        .subscribe({
          next: () => {
            const msgIndex = this.messages.findIndex(m => m.id === this.editingMessageId);
            if (msgIndex !== -1) this.messages[msgIndex].messageText = this.messageContent + " (แก้ไขแล้ว)";
            this.cancelEdit();
          },
          error: (err) => console.error(err)
        });
      return;
    }

    // 📨 โหมดส่งข้อความใหม่ (FormData)
    const formData = new FormData();
    formData.append('ReceiverId', this.activePartnerId);
    if (this.activeProductId) formData.append('ProductId', this.activeProductId.toString());
    if (this.activeExchangeId) formData.append('ExchangeRequestId', this.activeExchangeId.toString());
    if (this.messageContent) formData.append('MessageText', this.messageContent);
    
    for (let file of this.selectedFiles) {
      formData.append('Files', file);
    }

    this.messageContent = ''; 
    this.selectedFiles = [];
    this.imagePreviews = [];
    this.fileInput.nativeElement.value = '';

    // โยน FormData เข้า API (คุณศรรามต้องไปแก้ chatService.sendMessage ให้รับ FormData ด้วยนะครับ)
    this.http.post<any>(`${environment.baseUrl}chat`, formData).subscribe({
      next: (newMessage) => {
        this.chatService.updateMessageThread([...this.messages, newMessage]);
        this.loadMyChats(); 
      },
      error: (err) => console.error('ส่งไม่ได้', err)
    });
  }

  // ⭐️ ฟังก์ชัน CRUD ข้อความ
  editMessage(msg: any) {
    if (msg.imageUrl) {
      alert('ไม่สามารถแก้ไขข้อความที่มีรูปภาพได้');
      return;
    }
    this.editingMessageId = msg.id;
    this.messageContent = msg.messageText.replace(' (แก้ไขแล้ว)', '');
  }

  cancelEdit() {
    this.editingMessageId = null;
    this.messageContent = '';
  }

  deleteMessage(msgId: number) {
    if (confirm('คุณต้องการยกเลิกข้อความนี้ใช่หรือไม่?')) {
      this.http.delete(`${environment.baseUrl}chat/message/${msgId}`).subscribe({
        next: () => {
          const msgIndex = this.messages.findIndex(m => m.id === msgId);
          if (msgIndex !== -1) {
            this.messages[msgIndex].messageText = "🚫 ข้อความถูกยกเลิกแล้ว";
            this.messages[msgIndex].imageUrl = null;
          }
        },
        error: (err) => console.error(err)
      });
    }
  }

  ngOnDestroy(): void {
    this.chatService.stopHubConnection();
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  loadMyChats() {
    this.chatService.getMyChats().subscribe({
      next: (res) => this.chats = res,
      error: (err) => console.error(err)
    });
  }
 
  // ⭐️ เปลี่ยนมารับค่า object chat ทั้งก้อน เพื่อดึงค่าสินค้าออกมาโชว์
  selectChat(chat: any) {
    this.activePartnerId = chat.partnerId;
    this.activePartnerName = chat.partnerName;
    this.activeProductId = chat.productId;
    this.activeProductName = chat.productName;
    this.activeProductImage = chat.productImageUrl;
    
    this.activeExchangeId = chat.exchangeRequestId || chat.exchangeId || null;

    // ดึงประวัติแชทห้องนี้
    this.chatService.getChatMessages(chat.partnerId, chat.productId).subscribe({
      next: (msgs) => {
        this.chatService.updateMessageThread(msgs);
        
        const chatToUpdate = this.chats.find(c => c.id === chat.id);
        if (chatToUpdate) chatToUpdate.unreadCount = 0;
      }
    });
  }

   
  scrollToBottom(): void {
    try {
      this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
    } catch(err) { }
  }
}