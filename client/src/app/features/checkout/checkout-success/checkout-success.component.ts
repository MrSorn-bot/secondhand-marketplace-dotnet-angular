import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-checkout-success',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './checkout-success.component.html'
})
export class CheckoutSuccessComponent implements OnInit {
  private cartService = inject(CartService);
  private route = inject(ActivatedRoute);

  paymentIntentId: string = '';

  ngOnInit() {
    // ล้างตะกร้าสินค้าทันทีที่โหลดหน้านี้
    this.cartService.clearCartLocally();

    // ดึงรหัสอ้างอิงจาก URL (เช่น pi_3Ta6Sv...) มาโชว์ให้ลูกค้าดู
    this.route.queryParams.subscribe(params => {
      this.paymentIntentId = params['payment_intent'] || '';
    });
  }
}