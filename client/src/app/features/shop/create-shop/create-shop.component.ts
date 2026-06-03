import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { ShopService } from '../../../core/services/shop.service';
import { AccountService } from '../../../core/services/account.service';
// ⭐️ 1. Import AddressService และ Interface
import { AddressService } from '../../../core/services/address.service'; 
import { ThaiAddress } from '../../../shared/models/Address';


@Component({
  selector: 'app-create-shop',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, NgSelectModule],
  templateUrl: './create-shop.component.html'
})
export class CreateShopComponent implements OnInit {
  private fb = inject(FormBuilder);
  private shopService = inject(ShopService);
  private accountService = inject(AccountService);
  private addressService = inject(AddressService); // ⭐️ 2. Inject Service
  private router = inject(Router);

  shopForm = this.fb.group({
    shopName: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required]],
    shopPhoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{9,10}$')]],
    receiverName: ['', Validators.required],
    addressLine: ['', Validators.required],
    province: [null as string | null, Validators.required],
    district: [null as string | null, Validators.required],
    subDistrict: [null as string | null, Validators.required],
    postalCode: ['', Validators.required],
  });

  logoFile: File | null = null;
  logoPreview: string | null = null;
  isSubmitting = false;

  // ⭐️ 3. ตัวแปรเก็บข้อมูลที่อยู่ทั้งหมด
  allAddresses: ThaiAddress[] = [];
  provinces: string[] = [];
  districts: string[] = [];
  subDistricts: string[] = [];

 ngOnInit() {
    // ⭐️ เรียกใช้ getThaiAddresses() แทน
    this.addressService.getThaiAddresses().subscribe({
      next: (data) => {
        this.allAddresses = data;
        this.provinces = [...new Set(data.map(item => item.province))].sort();
      }
    });
  }

  // ⭐️ 5. ทำงานเมื่อเปลี่ยนจังหวัด
  onProvinceChange() {
    // ล้างค่าอำเภอ ตำบล รหัสไปรษณีย์ ทิ้งก่อน
    this.shopForm.patchValue({ district: null, subDistrict: null, postalCode: '' });
    
    const selectedProv = this.shopForm.value.province;
    if (!selectedProv) {
      this.districts = [];
      this.subDistricts = [];
      return;
    }

    // หากรองเอาเฉพาะ "อำเภอ" ที่อยู่ใน "จังหวัด" ที่เลือก
    const filtered = this.allAddresses.filter(a => a.province === selectedProv);
    this.districts = [...new Set(filtered.map(a => a.district))].sort();
  }

  // ⭐️ 6. ทำงานเมื่อเปลี่ยนอำเภอ
  onDistrictChange() {
    this.shopForm.patchValue({ subDistrict: null, postalCode: '' });
    
    const selectedProv = this.shopForm.value.province;
    const selectedDist = this.shopForm.value.district;

    if (!selectedDist) {
      this.subDistricts = [];
      return;
    }

    // หากรองเอาเฉพาะ "ตำบล" ที่อยู่ใน "จังหวัดและอำเภอ" ที่เลือก
    const filtered = this.allAddresses.filter(
      a => a.province === selectedProv && a.district === selectedDist
    );
    this.subDistricts = [...new Set(filtered.map(a => a.subDistrict))].sort();
  }

  // ⭐️ 7. เพิ่มใหม่! ทำงานเมื่อเปลี่ยนตำบล (ดึงรหัสไปรษณีย์ให้อัตโนมัติ)
  onSubDistrictChange() {
    const selectedProv = this.shopForm.value.province;
    const selectedDist = this.shopForm.value.district;
    const selectedSubDist = this.shopForm.value.subDistrict;

    if (selectedSubDist) {
      const match = this.allAddresses.find(
        a => a.province === selectedProv && 
             a.district === selectedDist && 
             a.subDistrict === selectedSubDist
      );
     // ในฟังก์ชัน onSubDistrictChange()
  if (match) {
    // ⭐️ เปลี่ยนจาก match.zipcode เป็น match.zipCode (ตัว C พิมพ์ใหญ่)
    this.shopForm.patchValue({ postalCode: match.zipCode });
  }
    } else {
      this.shopForm.patchValue({ postalCode: '' });
    }
  }


  // เลือกรูปภาพ
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.logoFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => this.logoPreview = e.target.result;
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (this.shopForm.invalid) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง');
      return;
    }

    this.isSubmitting = true;
    const formValues = this.shopForm.value;

    // ⭐️ ใช้ FormData เพื่อส่งไฟล์รูปและข้อมูลไปยัง [FromForm] C#
    const formData = new FormData();
    formData.append('ShopName', formValues.shopName!);
    formData.append('Description', formValues.description!);
    formData.append('ShopPhoneNumber', formValues.shopPhoneNumber!);
    
    if (this.logoFile) {
      formData.append('LogoFile', this.logoFile);
    }

    // ส่ง Nested Object (ที่อยู่) ไปให้ C# แกะได้ถูกต้อง
    formData.append('ShopAddress.ReceiverName', formValues.receiverName!);
    formData.append('ShopAddress.PhoneNumber', formValues.shopPhoneNumber!); // ใช้เบอร์ร้านเป็นเบอร์รับของ
    formData.append('ShopAddress.AddressLine', formValues.addressLine!);
    formData.append('ShopAddress.Province', formValues.province!);
    formData.append('ShopAddress.District', formValues.district!);
    formData.append('ShopAddress.SubDistrict', formValues.subDistrict!);
    formData.append('ShopAddress.PostalCode', formValues.postalCode!);
    formData.append('ShopAddress.IsDefault', 'true');

    this.shopService.createShop(formData as any).subscribe({
      next: () => {
        alert('เปิดร้านค้าสำเร็จ! ยินดีต้อนรับคุณผู้ขาย');
        this.accountService.getUserInfo().subscribe({
          next: () => this.router.navigateByUrl('/seller-dashboard')
        });
      },
      error: (err) => {
        console.error('เกิดข้อผิดพลาด:', err);
        this.isSubmitting = false;
      }
    });
  }
}