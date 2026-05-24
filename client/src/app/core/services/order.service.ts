import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private http = inject(HttpClient);
  baseUrl = environment.baseUrl;

  // 1. สร้างออเดอร์ใหม่ (ส่ง AddressId ไปให้ .NET)
  createOrder(addressId: number) {
    return this.http.post<any>(this.baseUrl + 'orders', addressId);
  }

  // 2. ดึงประวัติการสั่งซื้อของฉัน
  getOrdersForUser() {
    return this.http.get<any[]>(this.baseUrl + 'orders');
  }

  // 3. ดึงออเดอร์ทั้งหมดของร้านค้า
  getOrdersForShop(shopId: number) {
    return this.http.get<any[]>(this.baseUrl + 'orders/shop/' + shopId);
  }

  // 4. สแกน QR อัปเดตสถานะ (เตรียมไว้ใช้ตอนทำหน้าสแกน)
  scanQRAndUpdateShipment(trackingNumber: string) {
    return this.http.put<any>(this.baseUrl + 'orders/scan-shipment/' + trackingNumber, {});
  }
}