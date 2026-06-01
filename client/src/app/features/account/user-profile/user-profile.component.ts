import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AccountService } from '../../../core/services/account.service';
import { Address } from '../../../shared/models/user';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-profile.component.html'
})
export class UserProfileComponent implements OnInit {
  private accountService = inject(AccountService);
  private toastr = inject(ToastrService);

  userInfo = { fullName: '', phoneNumber: '' };
  
  // โครงสร้างที่อยู่
  address: Address = {
    id: 0,
    receiverName: '',
    phoneNumber: '',
    addressLine: '',
    subDistrict: '',
    district: '',
    province: '',
    postalCode: '',
    isDefault: true
  };

  isSavingProfile = false;
  isSavingAddress = false;

  ngOnInit() {
    this.accountService.getUserInfo().subscribe({
      next: (user: any) => {
        this.userInfo.fullName = user.fullName || '';
        this.userInfo.phoneNumber = user.phoneNumber || '';
        
        // ถ้าเคยมีที่อยู่แล้ว ให้ดึงอันแรกมาโชว์ (C# ส่งมาเป็น Array ชื่อ addresses)
        if (user.addresses && user.addresses.length > 0) {
          this.address = { ...user.addresses[0] };
        }
      }
    });
  }

  saveProfile() {
    this.isSavingProfile = true;
    this.accountService.updateProfile(this.userInfo).subscribe({
      next: () => {
        this.toastr.success('บันทึกข้อมูลส่วนตัวเรียบร้อย', 'สำเร็จ');
        this.isSavingProfile = false;
      },
      error: () => {
        this.toastr.error('บันทึกข้อมูลไม่สำเร็จ', 'ข้อผิดพลาด');
        this.isSavingProfile = false;
      }
    });
  }

  saveAddress() {
    this.isSavingAddress = true;
    this.accountService.updateAddress(this.address).subscribe({
      next: (res: any) => {
        this.address = res; // อัปเดต ID จาก Database
        this.toastr.success('บันทึกที่อยู่จัดส่งเรียบร้อย', 'สำเร็จ');
        this.isSavingAddress = false;
      },
      error: () => {
        this.toastr.error('บันทึกที่อยู่ไม่สำเร็จ', 'ข้อผิดพลาด');
        this.isSavingAddress = false;
      }
    });
  }
}