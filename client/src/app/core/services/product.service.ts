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
      
      if (typeof shopParamsOrShopId === 'number') {
        params = params.append('shopId', shopParamsOrShopId.toString());
      } else {
        if (shopParamsOrShopId.shopId) params = params.append('shopId', shopParamsOrShopId.shopId.toString());
        if (shopParamsOrShopId.pageIndex) params = params.append('pageIndex', shopParamsOrShopId.pageIndex.toString());
        if (shopParamsOrShopId.pageSize) params = params.append('pageSize', shopParamsOrShopId.pageSize.toString());
        if (shopParamsOrShopId.search) params = params.append('search', shopParamsOrShopId.search);
        
        if (shopParamsOrShopId.categoryId && shopParamsOrShopId.categoryId > 0) {
          params = params.append('categoryId', shopParamsOrShopId.categoryId.toString());
        } else if (shopParamsOrShopId.category) {
          params = params.append('category', shopParamsOrShopId.category);
        }

        if (shopParamsOrShopId.province) {
          params = params.append('province', shopParamsOrShopId.province);
        }
        // ⭐️ เพิ่มพารามิเตอร์ตัวกรองขั้นสูง (Advanced Filters)
        if (shopParamsOrShopId.minPrice > 0) params = params.append('minPrice', shopParamsOrShopId.minPrice.toString());
        if (shopParamsOrShopId.maxPrice > 0) params = params.append('maxPrice', shopParamsOrShopId.maxPrice.toString());
        if (shopParamsOrShopId.minCondition > 0) params = params.append('minCondition', shopParamsOrShopId.minCondition.toString());
        if (shopParamsOrShopId.usageDuration) params = params.append('usageDuration', shopParamsOrShopId.usageDuration);
        if (shopParamsOrShopId.isExchangeable) params = params.append('isExchangeable', 'true');
        if (shopParamsOrShopId.hasWarranty) params = params.append('hasWarranty', 'true');
        if (shopParamsOrShopId.hasBox) params = params.append('hasBox', 'true');
      }
    }

    return this.http.get<Pagination<Product>>(this.baseUrl + 'products', { params }); 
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