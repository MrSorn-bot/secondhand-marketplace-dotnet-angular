import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Cart } from '../../shared/models/cart';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private http = inject(HttpClient);
  baseUrl = environment.baseUrl;

  cart = signal<Cart | null>(null);

  getCart() {
    // ⭐️ ใช้ .pipe(tap(...)) แทน เพื่อให้มันรีเทิร์นค่ากลับไปเป็น Observable
    return this.http.get<Cart>(this.baseUrl + 'cart', { withCredentials: true }).pipe(
      tap(cart => this.cart.set(cart))
    );
  }
// เพิ่มสินค้าลงตะกร้า
  addItemToCart(productId: number, quantity: number = 1) {
    this.http.post<Cart>(this.baseUrl + `cart/add?productId=${productId}&quantity=${quantity}`, {}).subscribe({
      next: cart => {
        this.cart.set(cart); 
        console.log('✅ เพิ่มลงตะกร้าสำเร็จ!', cart);
      },
      error: err => console.error('❌ เพิ่มลงตะกร้าไม่สำเร็จ', err)
    });
  }

  removeItemFromCart(productId: number) {
    this.http.delete<Cart>(this.baseUrl + 'cart/remove/' + productId).subscribe({
      next: cart => this.cart.set(cart)
    });
  }

  clearCartLocally() {
    this.cart.set(null);
   
  }
}