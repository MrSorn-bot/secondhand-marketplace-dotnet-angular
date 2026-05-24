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
// ⭐️ เพิ่มฟังก์ชันนี้เข้าไปใหม่ครับ
  clearCart() {
    // 1. ยิง API ไปสั่งลบตะกร้าใน Database (หลังบ้าน)
    this.http.delete(this.baseUrl + 'cart/clear-cart').subscribe({
      next: () => {
        // 2. พอลบหลังบ้านสำเร็จ ค่อยมาลบ Signal ในหน้าบ้าน
        this.cart.set(null);
        localStorage.removeItem('cart_id');
        console.log('✅ ล้างตะกร้าสำเร็จ (ทั้งหน้าบ้านและหลังบ้าน)');
      },
      error: err => {
        console.error('❌ ล้างตะกร้าไม่สำเร็จ', err);
        // ถ้าอยากให้ชัวร์ ถึง API จะพัง เราก็ควรเคลียร์หน้าบ้านทิ้งไปก่อน
        this.cart.set(null); 
        localStorage.removeItem('cart_id');
      }
    });
  }
}