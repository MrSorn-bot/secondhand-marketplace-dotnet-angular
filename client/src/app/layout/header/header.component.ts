import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router'; 
import { AccountService } from '../../core/services/account.service';
import { CartService } from '../../core/services/cart.service';
import { ImageHelper } from '../../shared/helper/image.helper';
// ⭐️ 1. นำเข้า ImageHelper (เช็คพาธให้ตรงกับโปรเจกต์ของคุณศรรามด้วยนะครับ)

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive], 
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  public accountService = inject(AccountService);
  private router = inject(Router);
  cartService = inject(CartService);
  
  itemCount = computed(() => {
    const cart = this.cartService.cart();
    if (!cart || !cart.cartItems) return 0;
    return cart.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  });
  
  // ⭐️ 2. เพิ่มฟังก์ชันแปลง URL รูปภาพ
  getImageUrl(url: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(url);
  }

  logout() {
    this.accountService.logout().subscribe({
      next: () => { 
        this.router.navigateByUrl('/account/login');
      }
    });
  }
}