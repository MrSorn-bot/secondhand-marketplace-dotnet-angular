import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Shop, ShopCreateData } from '../../shared/models/shop';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShopService {
  baseUrl = environment.baseUrl;
  private http = inject(HttpClient);
  
  // ใช้ Signal เก็บข้อมูลร้านค้าของตัวเอง
  currentShop = signal<Shop | null>(null);

  getMyShop() {
    return this.http.get<Shop>(this.baseUrl + 'shops/my-shop', { withCredentials: true }).pipe(
      tap(shop => this.currentShop.set(shop))
    );
  }

  createShop(data: ShopCreateData) {
    return this.http.post<Shop>(this.baseUrl + 'shops', data, { withCredentials: true }).pipe(
      tap(shop => this.currentShop.set(shop))  
    );
  }

  updateShop(data: ShopCreateData) {
    return this.http.put<Shop>(this.baseUrl + 'shops', data, { withCredentials: true }).pipe(
      tap(shop => this.currentShop.set(shop))
    );
  }
}