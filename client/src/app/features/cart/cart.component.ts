import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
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

  // ⭐️ 1. ฟังก์ชันบังคับเสกให้จำนวนเป็น 1 ชิ้นเสมอ (แก้บั๊กภาพเบิ้ล)
  getFixedQuantity(item: any): number {
    return 1; 
  }

  // ⭐️ 2. บังคับคำนวณราคารวมโดยคิดแค่ชิ้นเดียวเสมอ
  getTotalPrice(): number {
    const cart = this.cartService.cart();
    if (!cart || !cart.cartItems) return 0;
    
    return cart.cartItems.reduce((total, item) => {
      // เอา ราคา * 1 (ไม่สน item.quantity ที่เบิ้ลมา)
      return total + (item.price * 1); 
    }, 0);
  }
}