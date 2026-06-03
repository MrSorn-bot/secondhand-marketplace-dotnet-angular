import { Component, OnInit, OnDestroy, inject, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ChatService } from '../../core/services/chat.service';
import { AccountService } from '../../core/services/account.service';
import { ImageHelper } from '../../shared/helper/image.helper';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-chatlist',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './chatlist.component.html',
  styleUrl: './chatlist.component.scss'
})
export class ChatlistComponent implements OnInit, OnDestroy, AfterViewChecked {
  private chatService = inject(ChatService);
  public accountService = inject(AccountService); 
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);

  @ViewChild('scrollMe') private myScrollContainer!: ElementRef;
  @ViewChild('fileInput') fileInput!: ElementRef;

  chats: any[] = [];
  currentUser: any;
  
  // ตัวแปรควบคุม Tab
  activeTab: string = 'all';

  messages: any[] = [];
  activePartnerId: string | null = null;
  activePartnerName: string = '';
  activePartnerImageUrl: string = ''; // ⭐️ เพิ่มตัวแปรเก็บรูปโปรไฟล์คู่สนทนา
  
  activeProductId: number | null = null;
  activeProductName: string = '';
  activeProductImage: string = '';
  activeExchangeId: number | null = null;
  messageContent: string = '';

  // ตัวแปรสำหรับจัดการรูปภาพและแก้ไขข้อความ
  selectedFiles: File[] = [];
  imagePreviews: string[] = [];
  editingMessageId: number | null = null;

  splitImages(imageUrls: string): string[] {
    if (!imageUrls) return [];
    return imageUrls.split(',').filter(url => url.trim() !== '');
  }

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
      const partnerImageUrl = params['partnerImageUrl']; // ⭐️ รับรูปโปรไฟล์มาด้วย (ถ้ามี)
      const productId = params['productId'];
      const exchangeId = params['exchangeId'];
      const productName = params['productName'];
      const productImage = params['productImage'];
      
      if (partnerId && partnerName) {
        this.selectChat({
          partnerId: partnerId,
          partnerName: partnerName,
          partnerImageUrl: partnerImageUrl || '', 
          productId: productId ? +productId : null,
          exchangeRequestId: exchangeId ? +exchangeId : null,
          productName: productName || '', 
          productImageUrl: productImage || '',
          isExchange: !!exchangeId
        });
      }
    });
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

  getImageUrl(imageUrl: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(imageUrl);
  }

  get filteredChats() {
    if (this.activeTab === 'buy') {
      return this.chats.filter(c => c.productId && c.productOwnerId !== this.currentUser?.id);
    }
    if (this.activeTab === 'sell') {
      return this.chats.filter(c => c.productId && c.productOwnerId === this.currentUser?.id);
    }
    if (this.activeTab === 'general') {
      return this.chats.filter(c => !c.productId);
    }
    if (this.activeTab === 'exchange') {
      return this.chats.filter(c => c.isExchange);
    }
    return this.chats; 
  }

  selectChat(chat: any) {
    this.activePartnerId = chat.partnerId;
    this.activePartnerName = chat.partnerName;
    
    // ⭐️ ดึงรูปคู่สนทนามาเก็บไว้ (เช็คชื่อตัวแปรให้ตรงกับที่ C# ส่งมาด้วยนะครับ อาจจะเป็น partnerImageUrl หรือ partnerProfileImageUrl)
    this.activePartnerImageUrl = chat.partnerImageUrl || chat.partnerProfileImageUrl || ''; 
    
    this.activeProductId = chat.productId;
    this.activeProductName = chat.productName;
    this.activeProductImage = chat.productImageUrl;
    this.activeExchangeId = chat.exchangeRequestId;
    
    this.chatService.getChatMessages(chat.partnerId, chat.productId, chat.exchangeRequestId).subscribe({
      next: (msgs) => {
        this.chatService.updateMessageThread(msgs);
        const chatToUpdate = this.chats.find(c => c.partnerId === chat.partnerId && c.productId === chat.productId && c.exchangeRequestId === chat.exchangeRequestId);
        if (chatToUpdate) chatToUpdate.unreadCount = 0;
      }
    });
  }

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
    if (this.selectedFiles.length === 0 && this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }

  sendMessage() {
    if (!this.activePartnerId || (this.messageContent.trim() === '' && this.selectedFiles.length === 0)) return;

    if (this.editingMessageId) {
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
    if(this.fileInput) this.fileInput.nativeElement.value = '';

    this.http.post<any>(`${environment.baseUrl}chat`, formData).subscribe({
      next: (newMessage) => {
        this.chatService.updateMessageThread([...this.messages, newMessage]);
        this.loadMyChats(); 
      },
      error: (err) => {
        console.error('ส่งข้อความไม่สำเร็จ', err);
        alert('เกิดข้อผิดพลาดในการส่งข้อความ');
      }
    });
  }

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

  scrollToBottom(): void {
    try {
      this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
    } catch(err) { }
  }
}