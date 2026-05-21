import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Cart } from '../../shared/models/cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private http = inject(HttpClient);
  baseUrl = environment.baseUrl;

  // ⭐️ สร้าง Signal ไว้เก็บข้อมูลตะกร้า ทุก Component สามารถมาดึงค่าจากตัวนี้ไปโชว์ได้เลย
  cart = signal<Cart | null>(null);

  // ดึงตะกร้าตอนเปิดเว็บ (เดี๋ยวเราค่อยเอาไปเรียกตอน Login เสร็จ)
  getCart() {
    return this.http.get<Cart>(this.baseUrl + 'cart').subscribe({
      next: cart => this.cart.set(cart)
    });
  }

  // เพิ่มสินค้าลงตะกร้า
  addItemToCart(productId: number, quantity: number = 1) {
    // ยิง POST ไปที่ /api/cart/add?productId=x&quantity=y
    return this.http.post<Cart>(this.baseUrl + `cart/add?productId=${productId}&quantity=${quantity}`, {}).subscribe({
      next: cart => {
        this.cart.set(cart); // อัปเดตข้อมูลตะกร้าใหม่ทันที
        console.log(' เพิ่มลงตะกร้าสำเร็จ!', cart);
      },
      error: err => console.error(' เพิ่มลงตะกร้าไม่สำเร็จ', err)
    });
  }

  // ลบสินค้าออกจากตะกร้า
  removeItemFromCart(productId: number) {
    return this.http.delete<Cart>(this.baseUrl + 'cart/remove/' + productId).subscribe({
      next: cart => this.cart.set(cart)
    });
  }
}