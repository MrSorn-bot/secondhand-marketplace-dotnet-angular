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

  // 2. สำหรับผู้ขาย: ดูข้อเสนอที่ "คนอื่นส่งมาขอแลก" (รองรับทั้งชื่อสั้นและชื่อยาว)
  getReceivedRequests() {
    return this.http.get<any[]>(this.baseUrl + 'exchange/received');
  }
  getReceivedExchangeRequests() {
    return this.getReceivedRequests(); // ⭐️ ลิงก์เชื่อมหาฟังก์ชันเดิม
  }

  // 3. สำหรับผู้ซื้อ: ดูข้อเสนอที่ "ตัวเองส่งไปขอแลก" (แก้บัคคอมไพล์จุดนี้)
  getSentRequests() {
    return this.http.get<any[]>(this.baseUrl + 'exchange/sent');
  }
  getSentExchangeRequests() {
    return this.getSentRequests(); // ⭐️ ลิงก์เชื่อมหาฟังก์ชันเดิม
  }

  // 4. ดูรายละเอียดของข้อเสนอแบบเจาะจง ตาม ID
  getExchangeRequestById(id: number) {
    return this.http.get<any>(this.baseUrl + `exchange/${id}`);
  }
  getExchangeRequestDetail(id: number) {
    return this.getExchangeRequestById(id); // ⭐️ ลิงก์เชื่อมหาฟังก์ชันเดิม
  }

  // 5. ⭐️ สำหรับผู้ขาย: "กดตอบรับ" ข้อเสนอแลกของ
  approveExchangeRequest(id: number) {
    // ส่งคำว่า "Approved" หรือ "1" ไปหลังบ้าน ขึ้นอยู่กับว่าฝั่ง C# คุณล็อกเป็น String หรือ Enum ตัวเลขครับ
    return this.updateExchangeStatus(id, 'Approved'); 
  }

  // 6. ⭐️ สำหรับผู้ขาย: "กดปฏิเสธ" ข้อเสนอแลกของ
  rejectExchangeRequest(id: number) {
    return this.updateExchangeStatus(id, 'Rejected'); // หรือ '2' ตามดีไซน์หลังบ้านครับ
  }

  // 7. ฟังก์ชันกลางสำหรับส่งอัปเดตสถานะเข้า API (โค้ดเดิมของคุณศรราม)
  updateExchangeStatus(id: number, status: string) {
    return this.http.put(this.baseUrl + `exchange/${id}/status`, `"${status}"`, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  // 8. สำหรับผู้ซื้อ: "ยกเลิกข้อเสนอ" (Delete)
  deleteExchangeRequest(id: number) {
    return this.http.delete(this.baseUrl + `exchange/${id}`);
  }
  cancelExchangeRequest(id: number) {
    return this.deleteExchangeRequest(id); // ⭐️ ลิงก์เชื่อมหาฟังก์ชันเดิม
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