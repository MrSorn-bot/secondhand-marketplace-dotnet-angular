import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgSelectModule } from '@ng-select/ng-select';
import { ShopService } from '../../../core/services/shop.service';
import { AddressService } from '../../../core/services/address.service';
import { ThaiAddress } from '../../../shared/models/Address';
import { ImageHelper } from '../../../shared/helper/image.helper';

@Component({
  selector: 'app-shop-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, NgSelectModule],
  templateUrl: './shop-settings.component.html'
})
export class ShopSettingsComponent implements OnInit {
  private shopService = inject(ShopService);
  private addressService = inject(AddressService);
  private toastr = inject(ToastrService);

  shopData: any = {
    shopName: '',
    description: '',
    shopPhoneNumber: '',
    shopAddress: {
      receiverName: '',
      phoneNumber: '',
      addressLine: '',
      subDistrict: null,
      district: null,
      province: null,
      postalCode: '',
      isDefault: true
    }
  };

  isSaving = false;
  
  // ⭐️ เพิ่มตัวแปรสำหรับจัดการรูปภาพ
  logoFile: File | null = null;
// ⭐️ เพิ่ม | undefined เข้าไป
logoPreview: string | null | undefined = null;

  allAddresses: ThaiAddress[] = [];
  provinces: string[] = [];
  districts: string[] = [];
  subDistricts: string[] = [];

  ngOnInit() {
    this.addressService.getThaiAddresses().subscribe({
      next: (data) => {
        this.allAddresses = data;
        this.provinces = [...new Set(data.map(item => item.province))].sort();
        this.loadShopData();
      }
    });
  }

  loadShopData() {
    this.shopService.getMyShop().subscribe({
      next: (shop) => {
        if (shop) {
          this.shopData.shopName = shop.shopName;
          this.shopData.description = shop.description;
          this.shopData.shopPhoneNumber = shop.shopPhoneNumber;
          
          // โหลดรูปเดิมมาแสดง
          if (shop.logo) {
            this.logoPreview = this.getImageUrl(shop.logo);
          }
          
          if (shop.shopAddress) {
            this.shopData.shopAddress = { ...shop.shopAddress };
            this.setupAddressDropdowns();
          }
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
      this.logoFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => this.logoPreview = e.target.result;
      reader.readAsDataURL(file);
    }
  }

  setupAddressDropdowns() {
    const prov = this.shopData.shopAddress.province;
    const dist = this.shopData.shopAddress.district;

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
    this.shopData.shopAddress.district = null;
    this.shopData.shopAddress.subDistrict = null;
    this.shopData.shopAddress.postalCode = '';
    this.districts = [];
    this.subDistricts = [];

    const selectedProv = this.shopData.shopAddress.province;
    if (selectedProv) {
      const filtered = this.allAddresses.filter(a => a.province === selectedProv);
      this.districts = [...new Set(filtered.map(a => a.district))].sort();
    }
  }

  onDistrictChange() {
    this.shopData.shopAddress.subDistrict = null;
    this.shopData.shopAddress.postalCode = '';
    this.subDistricts = [];

    const selectedProv = this.shopData.shopAddress.province;
    const selectedDist = this.shopData.shopAddress.district;

    if (selectedDist) {
      const filtered = this.allAddresses.filter(a => a.province === selectedProv && a.district === selectedDist);
      this.subDistricts = [...new Set(filtered.map(a => a.subDistrict))].sort();
    }
  }

  onSubDistrictChange() {
    const selectedProv = this.shopData.shopAddress.province;
    const selectedDist = this.shopData.shopAddress.district;
    const selectedSub = this.shopData.shopAddress.subDistrict;

    if (selectedSub) {
      const match = this.allAddresses.find(a => 
        a.province === selectedProv && 
        a.district === selectedDist && 
        a.subDistrict === selectedSub
      );
      if (match) {
        this.shopData.shopAddress.postalCode = match.zipCode; 
      }
    } else {
      this.shopData.shopAddress.postalCode = '';
    }
  }

  saveShop() {
    this.isSaving = true;

    // ⭐️ แปลงร่างข้อมูลเป็น FormData เพื่อส่งไฟล์รูปได้
    const formData = new FormData();
    formData.append('ShopName', this.shopData.shopName);
    formData.append('Description', this.shopData.description || '');
    formData.append('ShopPhoneNumber', this.shopData.shopPhoneNumber || '');
    
    // แนบไฟล์รูปลงไป
    if (this.logoFile) {
      formData.append('LogoFile', this.logoFile);
    }

    // แนบข้อมูลที่อยู่
    formData.append('ShopAddress.ReceiverName', this.shopData.shopAddress.receiverName || '');
    formData.append('ShopAddress.PhoneNumber', this.shopData.shopPhoneNumber || '');
    formData.append('ShopAddress.AddressLine', this.shopData.shopAddress.addressLine || '');
    formData.append('ShopAddress.Province', this.shopData.shopAddress.province || '');
    formData.append('ShopAddress.District', this.shopData.shopAddress.district || '');
    formData.append('ShopAddress.SubDistrict', this.shopData.shopAddress.subDistrict || '');
    formData.append('ShopAddress.PostalCode', this.shopData.shopAddress.postalCode || '');
    formData.append('ShopAddress.IsDefault', 'true');

    this.shopService.updateShop(formData).subscribe({
      next: () => {
        this.toastr.success('บันทึกข้อมูลร้านค้าเรียบร้อย', 'สำเร็จ');
        this.isSaving = false;
        this.logoFile = null; // รีเซ็ตไฟล์
      },
      error: () => {
        this.toastr.error('บันทึกข้อมูลไม่สำเร็จ', 'ข้อผิดพลาด');
        this.isSaving = false;
      }
    });
  }
}