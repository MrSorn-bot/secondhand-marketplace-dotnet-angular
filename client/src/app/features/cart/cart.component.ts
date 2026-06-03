import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; // ⭐️ นำเข้า Router เพิ่ม
import { CartService } from '../../core/services/cart.service';
import { ImageHelper } from '../../shared/helper/image.helper'; 
import { AlertService } from '../../core/services/alert.service'; 

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  cartService = inject(CartService);
  private alertService = inject(AlertService); 
  private router = inject(Router); // ⭐️ Inject Router สำหรับเปลี่ยนหน้าตอน Checkout
  
  getImageUrl(imageUrl: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(imageUrl);
  }

  async removeItem(productId: number, productName: string) {
    const isConfirmed = await this.alertService.confirm(
      'ยืนยันการลบ?', 
      `คุณต้องการลบ "${productName}" ออกจากตะกร้าใช่หรือไม่?`,
      'ใช่, ลบเลย!'
    );

    if (isConfirmed) {
      this.cartService.removeItemFromCart(productId);
      this.alertService.info(`นำ ${productName} ออกจากตะกร้าแล้ว`, 'ลบสำเร็จ');
    }
  }

  getFixedQuantity(item: any): number {
    return 1; 
  }

  getTotalPrice(): number {
    const cart = this.cartService.cart();
    if (!cart || !cart.cartItems) return 0;
    
    return cart.cartItems.reduce((total, item) => {
      // เอา ราคา * 1 (ไม่สน item.quantity ที่เบิ้ลมา)
      return total + (item.price * 1); 
    }, 0);
  }

  // ==========================================
  // ⭐️ ส่วนที่เพิ่มใหม่สำหรับจัดการสินค้าหมด
  // ==========================================

  // 1. ฟังก์ชันเช็คว่าสินค้านี้หมดหรือยัง (สมมติว่า Backend ส่งฟิลด์ stock มา)
 // ⭐️ เช็คจาก quantity และ status ตามโมเดลของคุณเลย
 isItemOutOfStock(item: any): boolean {
    // ถ้าสต็อกจริงบน Backend เป็น 0 แปลว่าโดนคนอื่นซื้อไปแล้ว (Sold)
    return item.quantityInStock === 0; 
  }

  // 2. ฟังก์ชันเช็คว่าตะกร้ามีสินค้าที่หมดสต็อกค้างอยู่ไหม (เอาไว้ปิดปุ่ม Checkout)
  hasOutOfStockItems(): boolean {
    const cart = this.cartService.cart();
    if (!cart || !cart.cartItems) return false;

    // หาว่ามีไอเทมไหนที่ stock === 0 บ้าง
    return cart.cartItems.some(item => this.isItemOutOfStock(item));
  }

  // 3. ฟังก์ชันสำหรับกดปุ่มสั่งซื้อ (Checkout)
  proceedToCheckout() {
    // เช็คก่อนว่ามีสินค้าหมดไหม
    if (this.hasOutOfStockItems()) {
      this.alertService.error(
        'ไม่สามารถดำเนินการต่อได้', 
        'มีสินค้าบางรายการในตะกร้าถูกขายไปแล้ว หรือหมดสต็อก กรุณาลบสินค้านั้นออกก่อนครับ'
      );
      return; // หยุดการทำงาน ไม่ให้ไปหน้า Checkout
    }

    // เช็คว่าตะกร้าว่างไหม
    const cart = this.cartService.cart();
    if (!cart || cart.cartItems.length === 0) {
      this.alertService.warning('ตะกร้าสินค้าของคุณว่างเปล่า', 'ไม่สามารถสั่งซื้อได้');
      return;
    }

    // ถ้าผ่านหมด ให้ไปหน้า Checkout ได้เลย!
    this.router.navigate(['/checkout']); 
  }
}