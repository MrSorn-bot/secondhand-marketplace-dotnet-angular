import { inject, Injectable } from '@angular/core';
import { of, tap, switchMap, catchError } from 'rxjs';
import { CartService } from './cart.service';
import { AccountService } from './account.service';
// import { SignalrService } from './signalr.service'; // ⭐️ ปิดไว้ก่อน รอทำระบบแชท

@Injectable({
  providedIn: 'root'
})
export class InitService {
  private cartService = inject(CartService);
  private accountService = inject(AccountService);
  // private signalrService = inject(SignalrService);

  init() {
    // 1. ยิงไปเช็คก่อนว่าตอนนี้ "ล็อกอินอยู่หรือเปล่า?"
    return this.accountService.getUserInfo().pipe(
      tap(user => {
        // ⭐️ อนาคตถ้าทำระบบแชท ค่อยมาเปิดคอมเมนต์ตรงนี้ครับ
        // if (user) this.signalrService.createHubConnection();
      }),
      switchMap(user => {
        // 2. ถ้าล็อกอินอยู่ (มี User) ค่อยสั่งให้ไปดึงตะกร้าของคนๆ นั้นมา
        // ไม่ต้องง้อ localStorage('cart_id') อีกต่อไป!
        if (user) {
          return this.cartService.getCart();
        }
        return of(null); // ถ้าไม่ได้ล็อกอิน ก็จบแค่นี้
      }),
      catchError(() => {
        // 3. ถ้าดึง User ไม่สำเร็จ (เช่น Cookie หมดอายุ หรือยังไม่ได้ล็อกอิน) ก็บอกให้ระบบโหลดหน้าเว็บต่อได้เลยไม่ต้องค้าง
        return of(null);
      })
    );
  }
}