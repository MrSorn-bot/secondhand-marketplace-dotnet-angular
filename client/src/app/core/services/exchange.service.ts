import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ExchangeService {
  private http = inject(HttpClient);
  baseUrl = environment.baseUrl;

  // 1. ลูกค้า "ยื่นข้อเสนอ" แลกเปลี่ยน
  createExchangeRequest(data: { ownerProductId: number, offeredProductId: number, message: string }) {
    return this.http.post(this.baseUrl + 'exchange', data);
  }

  // 2. สำหรับผู้ขาย: ดูข้อเสนอที่ "คนอื่นส่งมาขอแลก"
  getReceivedRequests() {
    return this.http.get<any[]>(this.baseUrl + 'exchange/received');
  }
  getReceivedExchangeRequests() {
    return this.getReceivedRequests(); 
  }

  // 3. สำหรับผู้ซื้อ: ดูข้อเสนอที่ "ตัวเองส่งไปขอแลก"
  getSentRequests() {
    return this.http.get<any[]>(this.baseUrl + 'exchange/sent');
  }
  getSentExchangeRequests() {
    return this.getSentRequests(); 
  }

  // 4. ดูรายละเอียดของข้อเสนอแบบเจาะจง ตาม ID
  getExchangeRequestById(id: number) {
    return this.http.get<any>(this.baseUrl + `exchange/${id}`);
  }
  getExchangeRequestDetail(id: number) {
    return this.getExchangeRequestById(id); 
  }

  // 5. ⭐️ สำหรับผู้ขาย: "กดตอบรับ" (1 = Approved)
  approveExchangeRequest(id: number) {
    return this.updateExchangeStatus(id, 1); 
  }

  // 6. ⭐️ สำหรับผู้ขาย: "กดปฏิเสธ" (2 = Rejected)
  rejectExchangeRequest(id: number) {
    return this.updateExchangeStatus(id, 2);
  }

  // 7. ⭐️ ฟังก์ชันกลางสำหรับส่งอัปเดตสถานะ (แก้ให้รับเป็น Number ตาม Enum)
  updateExchangeStatus(id: number, status: number) {
    // ลบเครื่องหมายคำพูด ("") ออก เพราะตอนนี้เราส่งเป็นตัวเลข Integer เพียวๆ
    return this.http.put(this.baseUrl + `exchange/${id}/status`, status, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  // 8. สำหรับผู้ซื้อ: "ยกเลิกข้อเสนอ" (Delete)
  deleteExchangeRequest(id: number) {
    return this.http.delete(this.baseUrl + `exchange/${id}`);
  }
  cancelExchangeRequest(id: number) {
    return this.deleteExchangeRequest(id); 
  }

  // 9. ดูประวัติข้อเสนอของฉัน "ทั้งหมด" (รวมส่งและรับ)
  getAllMyExchangeRequests() {
    return this.http.get<any[]>(this.baseUrl + 'exchange/my-all');
  }

  // 10. สำหรับแอดมิน: ดูข้อเสนอทั้งหมดในระบบ
  getAllExchangeRequestsInSystem() {
    return this.http.get<any[]>(this.baseUrl + 'exchange/all');
  }
}