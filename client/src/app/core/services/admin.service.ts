// ⭐️ 1. อย่าลืมเพิ่ม HttpParams ในบรรทัด import นี้
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment'; 

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private http = inject(HttpClient);
  private baseUrl = environment.baseUrl; 

  // ==========================================
  // ⭐️ 2. ปรับฟังก์ชันนี้ให้รับค่า startDate และ endDate
  // ==========================================
  getDashboardStats(startDate?: string, endDate?: string) {
    // สร้างตัวจัดการพารามิเตอร์ของ Angular
    let params = new HttpParams();

    // ถ้ามีการส่งวันที่มา ให้แนบเข้าไปใน URL
    if (startDate) {
      params = params.append('startDate', startDate);
    }
    if (endDate) {
      params = params.append('endDate', endDate);
    }

    // สั่งยิง GET Request พร้อมแนบ params ไปด้วย
    return this.http.get<any>(`${this.baseUrl}admin/dashboard-stats`, { params });
  }
  // ==========================================

  // 2. ดึงรายชื่อ User ทั้งหมด
  getUsers() {
    return this.http.get<any[]>(this.baseUrl + 'admin/users');
  }

  // 3. สลับสถานะ User (ระงับ <-> ใช้งานปกติ)
  toggleUserStatus(userId: string) {
    return this.http.post(this.baseUrl + `admin/users/${userId}/toggle-status`, {});
  }

  // 4. ดึงรายชื่อร้านค้าทั้งหมด
  getShops() {
    return this.http.get<any[]>(this.baseUrl + 'admin/shops');
  }

  getUserById(id: string) {
    // 1. เปลี่ยนจาก 'admin/users/' เป็น 'Admin/users/' 
    // 2. แอบแนบ { withCredentials: true } ไปด้วย เพื่อให้มันส่ง Cookie ยืนยันตัวตนว่าเราเป็นแอดมิน
    return this.http.get<any>(this.baseUrl + 'Admin/users/' + id, { 
      withCredentials: true 
    });
  }
  
  // 5. สลับสถานะร้านค้า (ระงับ <-> ใช้งานปกติ)
  toggleShopStatus(shopId: number) {
    return this.http.post(this.baseUrl + `admin/shops/${shopId}/toggle-status`, {});
  }
}