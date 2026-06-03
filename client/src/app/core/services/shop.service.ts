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
  
  currentShop = signal<Shop | null>(null);

  getMyShop() {
    return this.http.get<Shop>(this.baseUrl + 'shops/my-shop').pipe(
      tap(shop => this.currentShop.set(shop))
    );
  }

  // ⭐️ แก้ให้รับ FormData ได้
  createShop(data: FormData | any) {
    return this.http.post<Shop>(this.baseUrl + 'shops', data).pipe(
      tap(shop => this.currentShop.set(shop))  
    );
  }

  autoCreateShop() {
    return this.http.post<any>(this.baseUrl + 'shops/auto-create', {});
  }

  // ⭐️ แก้ให้รับ FormData ได้
  updateShop(data: FormData | any) {
    return this.http.put<Shop>(this.baseUrl + 'shops', data).pipe(
      tap(shop => this.currentShop.set(shop))
    );
  }

  getProducts() {
    return this.http.get<Pagination<Product>>(this.baseUrl + 'products');
  }

  createProduct(productData: any) {
    return this.http.post<Product>(this.baseUrl + 'products', productData);
  }

  getCategories() {
    return this.http.get<Category[]>(this.baseUrl + 'categories');
  }

  getShopById(id: number) {
    return this.http.get<Shop>(this.baseUrl + 'shops/' + id);
  }

  getShops() {
    return this.http.get<Shop[]>(this.baseUrl + 'shops');
  }
}