import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment'; // เช็ค path ให้ตรงกับโปรเจกต์คุณ

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private http = inject(HttpClient);
  private baseUrl = environment.baseUrl; 

  // 1. ดึงข้อมูลสถิติหน้า Dashboard
  getDashboardStats() {
    return this.http.get<any>(this.baseUrl + 'admin/dashboard-stats');
  }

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

  // 5. สลับสถานะร้านค้า (ระงับ <-> ใช้งานปกติ)
  toggleShopStatus(shopId: number) {
    return this.http.post(this.baseUrl + `admin/shops/${shopId}/toggle-status`, {});
  }
}