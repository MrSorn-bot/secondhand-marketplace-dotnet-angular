import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgSelectModule } from '@ng-select/ng-select'; // ⭐️ 1. Import NgSelectModule
import { AccountService } from '../../../core/services/account.service';
import { AddressService } from '../../../core/services/address.service'; // ⭐️ 2. Import AddressService
import { Address } from '../../../shared/models/user';
import { ThaiAddress } from '../../../shared/models/Address';
import { ImageHelper } from '../../../shared/helper/image.helper';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, NgSelectModule], // ⭐️ 3. เพิ่ม NgSelectModule
  templateUrl: './user-profile.component.html'
})
export class UserProfileComponent implements OnInit {
  private accountService = inject(AccountService);
  private addressService = inject(AddressService);
  private toastr = inject(ToastrService);

  userInfo = { fullName: '', phoneNumber: '' };
  
  // ⭐️ 4. เพิ่มตัวแปรสำหรับรูปโปรไฟล์
  profileFile: File | null = null;
  profilePreview: string | null | undefined = null;
  
  address: Address = {
    id: 0,
    receiverName: '',
    phoneNumber: '',
    addressLine: '',
    subDistrict: null as any, // กำหนดเป็น null เพื่อให้ Dropdown ว่างตอนแรก
    district: null as any,
    province: null as any,
    postalCode: '',
    isDefault: true
  };

  isSavingProfile = false;
  isSavingAddress = false;

  // ⭐️ 5. ตัวแปรสำหรับ Dropdown ที่อยู่
  allAddresses: ThaiAddress[] = [];
  provinces: string[] = [];
  districts: string[] = [];
  subDistricts: string[] = [];

  ngOnInit() {
    // ⭐️ ดึงข้อมูลที่อยู่ประเทศไทยขึ้นมาก่อน
    this.addressService.getThaiAddresses().subscribe({
      next: (data) => {
        this.allAddresses = data;
        this.provinces = [...new Set(data.map(item => item.province))].sort();
        
        // เมื่อได้ที่อยู่ครบ ค่อยดึงข้อมูล User
        this.loadUserData();
      }
    });
  }

  loadUserData() {
    this.accountService.getUserInfo().subscribe({
      next: (user: any) => {
        this.userInfo.fullName = user.fullName || '';
        this.userInfo.phoneNumber = user.phoneNumber || '';
        
        // ⭐️ โหลดรูปล่าสุดมาโชว์
       this.profilePreview = user.profilePictureUrl ? this.getImageUrl(user.profilePictureUrl) : null;
        
        if (user.addresses && user.addresses.length > 0) {
          this.address = { ...user.addresses[0] };
          this.setupAddressDropdowns(); // ⭐️ เตรียม Dropdown ให้ตรงกับที่อยู่เดิม
        }
      }
    });
  }

  getImageUrl(imageUrl: string | null | undefined): string {
      return ImageHelper.getPrimaryImageUrl(imageUrl);
    }
  // ⭐️ ฟังก์ชันเมื่อผู้ใช้เลือกรูปใหม่
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.profileFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => this.profilePreview = e.target.result;
      reader.readAsDataURL(file);
    }
  }

  // ==========================================
  // ⭐️ โซนจัดการ Dropdown ที่อยู่ (เหมือนร้านค้า)
  // ==========================================
  setupAddressDropdowns() {
    const prov = this.address.province;
    const dist = this.address.district;

    if (prov) {
      const filteredDist = this.allAddresses.filter(a => a.province === prov);
      this.districts = [...new Set(filteredDist.map(a => a.district))].sort();
    }
    if (dist) {
      const filteredSub = this.allAddresses.filter(a => a.province === prov && a.district === dist);
      this.subDistricts = [...new Set(filteredSub.map(a => a.subDistrict))].sort();
    }
  }

  onProvinceChange() {
    this.address.district = null as any;
    this.address.subDistrict = null as any;
    this.address.postalCode = '';
    this.districts = [];
    this.subDistricts = [];

    const selectedProv = this.address.province;
    if (selectedProv) {
      const filtered = this.allAddresses.filter(a => a.province === selectedProv);
      this.districts = [...new Set(filtered.map(a => a.district))].sort();
    }
  }

  onDistrictChange() {
    this.address.subDistrict = null as any;
    this.address.postalCode = '';
    this.subDistricts = [];

    const selectedProv = this.address.province;
    const selectedDist = this.address.district;

    if (selectedDist) {
      const filtered = this.allAddresses.filter(a => a.province === selectedProv && a.district === selectedDist);
      this.subDistricts = [...new Set(filtered.map(a => a.subDistrict))].sort();
    }
  }

  onSubDistrictChange() {
    const selectedProv = this.address.province;
    const selectedDist = this.address.district;
    const selectedSub = this.address.subDistrict;

    if (selectedSub) {
      const match = this.allAddresses.find(a => 
        a.province === selectedProv && 
        a.district === selectedDist && 
        a.subDistrict === selectedSub
      );
      if (match) {
        this.address.postalCode = match.zipCode; 
      }
    } else {
      this.address.postalCode = '';
    }
  }

  // ==========================================
  // ⭐️ โซนบันทึกข้อมูล
  // ==========================================
  saveProfile() {
    this.isSavingProfile = true;

    // ⭐️ ใช้ FormData เพื่อให้ส่งรูปไป C# ได้
    const formData = new FormData();
    formData.append('FullName', this.userInfo.fullName);
    formData.append('PhoneNumber', this.userInfo.phoneNumber);
    
    if (this.profileFile) {
      formData.append('ProfilePicture', this.profileFile);
    }

    this.accountService.updateProfile(formData).subscribe({
      next: () => {
        this.toastr.success('บันทึกข้อมูลส่วนตัวเรียบร้อย', 'สำเร็จ');
        this.isSavingProfile = false;
        this.profileFile = null; // รีเซ็ตไฟล์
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
        this.address = res; 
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