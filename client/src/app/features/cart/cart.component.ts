import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ImageHelper } from '../../shared/helper/image.helper'; 

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  // ⭐️ เรียกใช้ CartService
  cartService = inject(CartService);

  // ⭐️ ฟังก์ชันแปลง URL รูปภาพ (เหมือนที่ทำใน ProductCard)
  getImageUrl(imageUrl: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(imageUrl);
  }

  // ลบสินค้า
  removeItem(productId: number) {
    this.cartService.removeItemFromCart(productId);
  }

  // คำนวณยอดรวมทั้งหมด
  getTotalPrice(): number {
    const cart = this.cartService.cart();
    if (!cart || !cart.cartItems) return 0;
    
    // เอา ราคา * จำนวน ของทุกชิ้นมารวมกัน
    return cart.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}