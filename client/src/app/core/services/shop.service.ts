import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Shop, ShopCreateData } from '../../shared/models/shop';
import { tap } from 'rxjs';
import { Pagination } from '../../shared/models/pagination';
import { Category } from '../../shared/models/Category';
import { Product } from '../../shared/models/Product';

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
  // =========================================
  // ส่วนที่เพิ่มใหม่: สำหรับดึงข้อมูลสินค้าและหมวดหมู่
  // =========================================

  getProducts() {
    // ดึงสินค้าทั้งหมด (เดี๋ยวเราค่อยมาเพิ่มระบบ HttpParams สำหรับแบ่งหน้า/ค้นหา ทีหลังได้ครับ)
    return this.http.get<Pagination<Product>>(this.baseUrl + 'products');
  }
// เพิ่มต่อท้ายใน class ShopService
  createProduct(productData: any) {
    return this.http.post<Product>(this.baseUrl + 'products', productData, { withCredentials: true });
  }
  getCategories() {
    return this.http.get<Category[]>(this.baseUrl + 'categories');
  }
}