import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment'; 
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
    return this.http.get<Pagination<Product>>(this.baseUrl + 'products/my-products');
  }

  // ⭐️ อัปเดต: รองรับทั้งงานเก่า (ส่งตัวเลข shopId) และงานใหม่ (ส่ง Object params)
  getProducts(shopParamsOrShopId?: any) {
    let params = new HttpParams();
    
    if (shopParamsOrShopId) {
      // 📌 กรณีงานเก่า: ตรวจสอบว่าเป็นตัวเลขหรือไม่ (เช่น getProducts(1))
      if (typeof shopParamsOrShopId === 'number') {
        params = params.append('shopId', shopParamsOrShopId.toString());
      } 
      // 📌 กรณีงานใหม่: ส่งมาเป็น Object (เช่น ShopParams จากหน้ารายการสินค้า)
      else {
        if (shopParamsOrShopId.shopId) {
          params = params.append('shopId', shopParamsOrShopId.shopId.toString());
        }
        if (shopParamsOrShopId.pageIndex) {
          params = params.append('pageIndex', shopParamsOrShopId.pageIndex.toString());
        }
        if (shopParamsOrShopId.pageSize) {
          params = params.append('pageSize', shopParamsOrShopId.pageSize.toString());
        }
        if (shopParamsOrShopId.search) {
          params = params.append('search', shopParamsOrShopId.search);
        }
        if (shopParamsOrShopId.category) {
          params = params.append('category', shopParamsOrShopId.category);
        }
      }
    }

    return this.http.get<Pagination<Product>>(this.baseUrl + 'products', { params }); 
  }

  getCategories() {
    return this.http.get<Category[]>(this.baseUrl + 'categories');
  }

  createProduct(productData: any) {
    return this.http.post<Product>(this.baseUrl + 'products', productData);
  }

  updateProduct(id: number, productData: any) {
    return this.http.put<Product>(this.baseUrl + 'products/' + id, productData);
  }

  deleteProduct(id: number) {
    return this.http.delete(this.baseUrl + 'products/' + id);
  }
}