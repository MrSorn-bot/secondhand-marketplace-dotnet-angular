import { Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; // ⭐️ เพิ่ม RouterModule สำหรับปุ่ม "กลับไปหน้าตะกร้า"
import { StripeService } from '../../core/services/stripe.service';
import { CartService } from '../../core/services/cart.service';
import { AlertService } from '../../core/services/alert.service';
import { OrderService } from '../../core/services/order.service';
import { firstValueFrom } from 'rxjs'; 
import { AddressService } from '../../core/services/address.service';

// ⭐️ 1. Import Component ลูกและ Modal ที่เราเพิ่งสร้างมาใช้งาน
import { AddressModalComponent } from '../../shared/components/address-modal/address-modal.component';
import { Address } from '../../shared/models/Address';

@Component({
  selector: 'app-checkout',
  standalone: true,
  // ⭐️ 2. อย่าลืมประกาศ Component ย่อยลงในช่อง imports ด้วย
  imports: [CommonModule, RouterModule, AddressModalComponent], 
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit, OnDestroy {
  stripeService = inject(StripeService);
  cartService = inject(CartService);
  alertService = inject(AlertService);
  orderService = inject(OrderService);
  router = inject(Router);
  addressService = inject(AddressService);

  @ViewChild('paymentElement', { static: true }) paymentElementRef!: ElementRef;

  addresses: Address[] = []; 
  selectedAddressId: number | null = null; 
  isLoading = false;

  // ⭐️ 3. เพิ่มตัวแปรสำหรับควบคุม Modal
  isAddressModalOpen = false;
  addressToEdit: Address | null = null;

  async ngOnInit() {
    this.loadAddresses();  

    try {
      const paymentElement = await this.stripeService.createPaymentElement();
      paymentElement.mount(this.paymentElementRef.nativeElement);
    } catch (error: any) {
      this.alertService.error('โหลดระบบชำระเงินไม่สำเร็จ: ' + error.message);
    }
  }

  get selectedAddress() {
    return this.addresses.find(a => a.id === this.selectedAddressId);
  }

  // ⭐️ 4. แก้ไขฟังก์ชันเปิด Modal ให้ทำงานได้จริง
  openAddressModal() {
    // ดึงข้อมูลที่อยู่เดิมไปใส่ฟอร์ม (ถ้ามี) หรือส่งค่าว่างไปถ้าเป็นการสร้างใหม่
    this.addressToEdit = this.addresses.find(a => a.id === this.selectedAddressId) || null; 
    this.isAddressModalOpen = true; 
  }

  // ⭐️ 5. เพิ่มฟังก์ชันรับข้อมูลจาก Modal แล้วยิง API บันทึก
  saveAddressFromModal(formData: any) {
    this.addressService.createOrUpdateAddress(formData).subscribe({
      next: () => {
        this.loadAddresses(); // บันทึกเสร็จ ให้โหลดที่อยู่ใหม่จากฐานข้อมูล
        this.isAddressModalOpen = false; // ปิด Modal
        this.alertService.success('บันทึกที่อยู่เรียบร้อยครับ!');
      },
      error: (err) => {
        console.error(err);
        this.alertService.error('เกิดข้อผิดพลาดในการบันทึกที่อยู่');
      }
    });
  }

  loadAddresses() {
    this.addressService.getUserAddresses().subscribe({
      next: (addresses) => {
        this.addresses = addresses;
        
        if (this.addresses.length > 0) {
          const defaultAddress = this.addresses.find(a => a.isDefault);
          this.selectedAddressId = defaultAddress ? defaultAddress.id : this.addresses[0].id;
        }
      },
      error: (err) => console.log('โหลดที่อยู่ไม่สำเร็จ', err)
    });
  }

  ngOnDestroy() {
    this.stripeService.disposeElements();
  }

  async confirmPayment() {
    if (!this.selectedAddressId) {
      this.alertService.error('กรุณาเลือกหรือเพิ่มที่อยู่จัดส่งก่อนชำระเงินครับ');
      return;
    }

    this.isLoading = true;
    try {
      await firstValueFrom(this.orderService.createOrder(this.selectedAddressId));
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