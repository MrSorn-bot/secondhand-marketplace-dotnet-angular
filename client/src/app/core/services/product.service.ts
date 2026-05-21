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

 
getProduct(id: number) {
    return this.http.get<any>(this.baseUrl + 'products/' + id);
  }
  
  getSellerProducts() {
    return this.http.get<Pagination<Product>>(this.baseUrl + 'products/my-products', { withCredentials: true });
  }

  // สำหรับหน้าแรกของเว็บลูกค้า (ดึงของทุกร้านมาโชว์)
  getProducts() {
    return this.http.get<Pagination<Product>>(this.baseUrl + 'products'); // ไม่ต้องใส่ withCredentials
  }
  // ดึงหมวดหมู่ทั้งหมด
  getCategories() {
    return this.http.get<Category[]>(this.baseUrl + 'categories');
  }

  // สร้างสินค้าใหม่ (ผู้ขาย)
  createProduct(productData: any) {
    return this.http.post<Product>(this.baseUrl + 'products', productData, { withCredentials: true });
  }

  // แก้ไขสินค้า (ใช้ PUT)
  updateProduct(id: number, productData: any) {
    return this.http.put<Product>(this.baseUrl + 'products/' + id, productData, { withCredentials: true });
  }

  // ลบสินค้า (ใช้ DELETE)
  deleteProduct(id: number) {
    return this.http.delete(this.baseUrl + 'products/' + id, { withCredentials: true });
  }
}