import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment'; // ปรับ path ให้ตรง
import { Pagination } from '../../shared/models/pagination';
import { Product } from '../../shared/models/Product';
import { Category } from '../../shared/models/Category';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  baseUrl = environment.baseUrl; 
  private http = inject(HttpClient);

  // ดึงสินค้าทั้งหมด
  getProducts() {
    return this.http.get<Pagination<Product>>(this.baseUrl + 'products');
  }

  // ดึงหมวดหมู่ทั้งหมด
  getCategories() {
    return this.http.get<Category[]>(this.baseUrl + 'categories');
  }

  // สร้างสินค้าใหม่ (ผู้ขาย)
  createProduct(productData: any) {
    return this.http.post<Product>(this.baseUrl + 'products', productData, { withCredentials: true });
  }
}