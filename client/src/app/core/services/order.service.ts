import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private http = inject(HttpClient);
  baseUrl = environment.baseUrl;

  createOrder(addressId: number) {
    return this.http.post<any>(this.baseUrl + 'orders', addressId);
  }

  getOrdersForUser() {
    return this.http.get<any[]>(this.baseUrl + 'orders');
  }

  getOrderById(id: number) {
    return this.http.get<any>(this.baseUrl + 'orders/' + id);
  }

  getOrdersForShop(shopId: number) {
    return this.http.get<any[]>(this.baseUrl + 'orders/shop/' + shopId);
  }
// เปลี่ยนสถานะเป็นจัดส่งแล้ว (ยิงไปที่ API scan-shipment)
  updateToShipped(trackingNumber: string) {
    return this.http.put(this.baseUrl + 'orders/scan-shipment/' + trackingNumber, {});
  }
  updateOrderShippingAddress(orderId: number, addressDto: any) {
    return this.http.put<any>(this.baseUrl + `orders/${orderId}/shipping-address`, addressDto);
  }

  getShippingLabel(orderId: number): Observable<Blob> {
    return this.http.get(this.baseUrl + `orders/${orderId}/shipping-label`, {
      responseType: 'blob',
    });
  }

  scanQRAndUpdateShipment(trackingNumber: string) {
    return this.http.put<any>(this.baseUrl + 'orders/scan-shipment/' + trackingNumber, {});
  }

  confirmOrder(orderId: number): Observable<any> {
    return this.http.put<any>(this.baseUrl + `orders/${orderId}/confirm`, {});
  }

  refundOrder(orderId: number): Observable<any> {
    return this.http.put<any>(this.baseUrl + `orders/${orderId}/refund`, {});
  }
  
}