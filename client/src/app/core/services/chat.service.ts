import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private http = inject(HttpClient);
  baseUrl = environment.baseUrl;
  
  hubUrl = environment.baseUrl.replace('api/', 'hub/chat');
  private hubConnection?: HubConnection;

  private messageThreadSource = new BehaviorSubject<any[]>([]);
  messageThread$ = this.messageThreadSource.asObservable();

  // ==========================================
  // 🟢 1. REST API ทั่วไป
  // ==========================================
  getMyChats() {
    return this.http.get<any[]>(this.baseUrl + 'chat');
  }

  // ⭐️ 1. เพิ่มการรับค่า productId ตรงนี้ครับ
 // ในไฟล์ chat.service.ts แก้ไขฟังก์ชัน getChatMessages เป็นแบบนี้ครับ
getChatMessages(partnerId: string, productId?: number, exchangeId?: number) {
  let url = this.baseUrl + 'chat/' + partnerId;
  const params = [];
  
  if (productId) params.push('productId=' + productId);
  if (exchangeId) params.push('exchangeId=' + exchangeId); // ⭐️ ประกอบร่าง exchangeId ลง URL
  
  if (params.length > 0) {
    url += '?' + params.join('&');
  }
  return this.http.get<any[]>(url);
}

  // ⭐️ 2. เพิ่มการรับค่า productId ตรงนี้ด้วยครับ
  sendMessage(receiverId: string, messageText: string, imageUrl: string = '', productId?: number, exchangeRequestId?: number) {
    return this.http.post(this.baseUrl + 'chat', { 
      receiverId, 
      messageText, 
      imageUrl, 
      productId, 
      exchangeRequestId // ⭐️ ส่งให้ C#
    });
  }

  // ==========================================
  // 🚀 2. SignalR (WebSockets) สำหรับ Real-time
  // ==========================================
  createHubConnection() {
    const token = localStorage.getItem('token'); 

    this.hubConnection = new HubConnectionBuilder()
      .withUrl(this.hubUrl, {
        accessTokenFactory: () => token || ''
      })
      .withAutomaticReconnect()
      .build();

    this.hubConnection.start()
      .then(() => console.log('✅ เชื่อมต่อ SignalR สำเร็จ!'))
      .catch(error => console.log('❌ เชื่อมต่อ SignalR ไม่สำเร็จ:', error));

    this.hubConnection.on('ReceiveNewMessage', (message: any) => {
      const currentMessages = this.messageThreadSource.getValue();
      this.messageThreadSource.next([...currentMessages, message]);
    });
  }

  stopHubConnection() {
    if (this.hubConnection) {
      this.hubConnection.stop();
    }
  }

  updateMessageThread(messages: any[]) {
    this.messageThreadSource.next(messages);
  }
}