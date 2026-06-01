import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ShopService } from '../../../core/services/shop.service';

@Component({
  selector: 'app-shop-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './shop-settings.component.html'
})
export class ShopSettingsComponent implements OnInit {
  private shopService = inject(ShopService);
  private toastr = inject(ToastrService);

  shopData: any = {
    shopName: '',
    description: '',
    shopPhoneNumber: '',
    shopAddress: {
      receiverName: '',
      phoneNumber: '',
      addressLine: '',
      subDistrict: '',
      district: '',
      province: '',
      postalCode: '',
      isDefault: true
    }
  };

  isSaving = false;

  ngOnInit() {
    this.shopService.getMyShop().subscribe({
      next: (shop) => {
        if (shop) {
          this.shopData.shopName = shop.shopName;
          this.shopData.description = shop.description;
          this.shopData.shopPhoneNumber = shop.shopPhoneNumber;
          
          if (shop.shopAddress) {
            this.shopData.shopAddress = { ...shop.shopAddress };
          }
        }
      }
    });
  }

  saveShop() {
    this.isSaving = true;
    // API อัปเดตร้านค้า รับข้อมูลทั้งร้านและที่อยู่ในก้อนเดียวเลย (ตาม ShopCreateDto ฝั่ง C#)
    this.shopService.updateShop(this.shopData).subscribe({
      next: () => {
        this.toastr.success('บันทึกข้อมูลร้านค้าเรียบร้อย', 'สำเร็จ');
        this.isSaving = false;
      },
      error: () => {
        this.toastr.error('บันทึกข้อมูลไม่สำเร็จ', 'ข้อผิดพลาด');
        this.isSaving = false;
      }
    });
  }
}