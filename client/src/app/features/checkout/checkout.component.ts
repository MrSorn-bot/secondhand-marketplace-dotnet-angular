import { Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StripeService } from '../../core/services/stripe.service';
import { CartService } from '../../core/services/cart.service';
import { AlertService } from '../../core/services/alert.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit, OnDestroy {
  stripeService = inject(StripeService);
  cartService = inject(CartService);
  alertService = inject(AlertService);
  router = inject(Router);

  // ⭐️ เรียกกล่อง 2 ใบจาก HTML (ที่อยู่ กับ บัตรเครดิต)
  @ViewChild('addressElement', { static: true }) addressElementRef!: ElementRef;
  @ViewChild('paymentElement', { static: true }) paymentElementRef!: ElementRef;

  isLoading = false;

  async ngOnInit() {
    try {
      // ให้ Service สร้างกล่องฟอร์มขึ้นมา แล้วเอามาแปะลงใน HTML
      const addressElement = await this.stripeService.createAddressElement();
      addressElement.mount(this.addressElementRef.nativeElement);

      const paymentElement = await this.stripeService.createPaymentElement();
      paymentElement.mount(this.paymentElementRef.nativeElement);
    } catch (error: any) {
      this.alertService.error('โหลดระบบชำระเงินไม่สำเร็จ: ' + error.message);
    }
  }

  ngOnDestroy() {
    // ทำลายทิ้งตอนเปลี่ยนหน้า เพื่อประหยัดเมมโมรี่ (สไตล์โปร!)
    this.stripeService.disposeElements();
  }

async confirmPayment() {
    this.isLoading = true;
    try {
      // ⭐️ ลบการเรียกสร้าง Token ออกไปได้เลย 
      // ⭐️ แล้วสั่งยืนยันการตัดเงินรวดเดียวจบ
      const result = await this.stripeService.confirmPayment();
      
      if (result?.error) {
        this.alertService.error(result.error.message || 'ชำระเงินไม่สำเร็จ');
      }
      
    } catch (error: any) {
      this.alertService.error(error.message);
    } finally {
      this.isLoading = false;
    }
  }
}