import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ImageHelper } from '../../shared/helper/image.helper'; 
// ⭐️ 1. Import แค่ AlertService ตัวเดียวพอ!
import { AlertService } from '../../core/services/alert.service'; 

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  cartService = inject(CartService);
  private alertService = inject(AlertService); // ⭐️ 2. Inject เข้ามา


  increaseQuantity(item: any) {
    this.cartService.addItemToCart(item.productId, 1);
  }

  // ⭐️ 2. ฟังก์ชันลดจำนวน (-1)
  decreaseQuantity(item: any) {
    if (item.quantity > 1) {
      // ถ้ามีมากกว่า 1 ชิ้น ส่งค่า -1 ไปให้หลังบ้านหักออก
      this.cartService.addItemToCart(item.productId, -1);
    } else {
      // ถ้าเหลือ 1 ชิ้น แล้วกดลดอีก ให้เรียกป๊อปอัปถามว่าจะลบไหม
      this.removeItem(item.productId, item.productName);
    }
  }
  
  getImageUrl(imageUrl: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(imageUrl);
  }

  // ⭐️ 3. อัปเกรดเป็น async/await และเรียกใช้ AlertService แบบหล่อๆ
  async removeItem(productId: number, productName: string) {
    
    // ถามยืนยันก่อน
    const isConfirmed = await this.alertService.confirm(
      'ยืนยันการลบ?', 
      `คุณต้องการลบ "${productName}" ออกจากตะกร้าใช่หรือไม่?`,
      'ใช่, ลบเลย!'
    );

    // ถ้ากด "ใช่" ก็สั่งลบ และโชว์ Toastr 
    if (isConfirmed) {
      this.cartService.removeItemFromCart(productId);
      this.alertService.info(`นำ ${productName} ออกจากตะกร้าแล้ว`, 'ลบสำเร็จ');
    }
    
  }

  getTotalPrice(): number {
    const cart = this.cartService.cart();
    if (!cart || !cart.cartItems) return 0;
    
    return cart.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}