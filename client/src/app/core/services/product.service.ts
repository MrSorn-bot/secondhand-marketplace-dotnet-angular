import { HttpClient ,HttpParams} from '@angular/common/http';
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

 getProducts(shopId?: number) {
    let params = new HttpParams();
    
    if (shopId) {
      params = params.append('shopId', shopId.toString());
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