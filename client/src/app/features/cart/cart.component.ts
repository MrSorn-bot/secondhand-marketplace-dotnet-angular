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

  // ⭐️ 1. เพิ่มจำนวน (+1) - เช็คสต๊อกก่อนทุกครั้ง
  increaseQuantity(item: any) {
    const maxStock = item.quantityInStock; // ใช้ฟิลด์ที่เราแมพมาจากหลังบ้าน

    if (maxStock !== undefined && item.quantity >= maxStock) {
      this.alertService.error(`ขออภัย สินค้านี้มีจำนวนจำกัด (เหลือ ${maxStock} ชิ้น)`, 'เพิ่มสินค้าไม่ได้');
      return; 
    }

    this.cartService.addItemToCart(item.productId, 1);
  }

  // ⭐️ 2. ลดจำนวน (-1) - ป้องกันติดลบแบบเด็ดขาด
  decreaseQuantity(item: any) {
    // ถ้ามีมากกว่า 1 ถึงจะอนุญาตให้ลด
    if (item.quantity > 1) {
      this.cartService.addItemToCart(item.productId, -1);
    } else {
      // ถ้าเหลือ 1 ให้เรียกฟังก์ชันลบสินค้าไปเลย
      this.removeItem(item.productId, item.productName);
    }
  }
  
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

  getTotalPrice(): number {
    const cart = this.cartService.cart();
    if (!cart || !cart.cartItems) return 0;
    
    return cart.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}