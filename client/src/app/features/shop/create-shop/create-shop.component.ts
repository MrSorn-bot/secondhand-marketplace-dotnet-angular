import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ShopService } from '../../../core/services/shop.service';
import { AccountService } from '../../../core/services/account.service';

@Component({
  selector: 'app-create-shop',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './create-shop.component.html'
})
export class CreateShopComponent {
  private fb = inject(FormBuilder);
  private shopService = inject(ShopService);
  private accountService = inject(AccountService);
  private router = inject(Router);

  shopForm = this.fb.group({
    shopName: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required]],
    shopPhoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{9,10}$')]]
  });

  onSubmit() {
    if (this.shopForm.valid) {
      this.shopService.createShop(this.shopForm.value as any).subscribe({
        next: () => {
          alert('เปิดร้านค้าสำเร็จ! ยินดีต้อนรับคุณผู้ขาย');
          
          // ⭐️ สำคัญ: ยิง API ไปดึงข้อมูล User ใหม่เพื่อให้ Role Seller อัปเดตเข้าระบบ
          this.accountService.getUserInfo().subscribe({
            next: () => {
              // พาไปหน้าหลังบ้านของร้านค้า
              this.router.navigateByUrl('/seller-dashboard');
            }
          });
        },
        error: (err) => console.error('เกิดข้อผิดพลาด:', err)
      });
    }
  }
}