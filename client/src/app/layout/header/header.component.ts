import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AccountService } from '../../core/services/account.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  public accountService = inject(AccountService);
  private router = inject(Router);
  cartService = inject(CartService);
  
itemCount = computed(() => {
    const cart = this.cartService.cart();
    if (!cart || !cart.cartItems) return 0;
    
    // เอาจำนวน (quantity) ของทุกรายการมาบวกกัน
    return cart.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  });
  
  logout() {
    this.accountService.logout().subscribe({
      next: () => { this.router.navigateByUrl('/account/login');
      }
    });
  }
}