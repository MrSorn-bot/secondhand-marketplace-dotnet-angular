import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select'; // ⭐️ 1. Import NgSelectModule
import { AddressService } from '../../../core/services/address.service';
import { ThaiAddress } from '../../../shared/models/Address';
import { Address } from '../../../shared/models/user'; 

@Component({
  selector: 'app-address-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, NgSelectModule], // ⭐️ 2. ใส่ใน imports
  templateUrl: './address-modal.component.html'
})
export class AddressModalComponent implements OnInit, OnChanges {
  @Input() isOpen = false;
  @Input() addressData: Address | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Address>();

  private addressService = inject(AddressService);

  formData: Address = {
    id: 0,
    receiverName: '',
    phoneNumber: '',
    addressLine: '',
    subDistrict: null as any,
    district: null as any,
    province: null as any,
    postalCode: '',
    isDefault: true
  };

  // ⭐️ 3. ตัวแปรสำหรับ Dropdown
  allAddresses: ThaiAddress[] = [];
  provinces: string[] = [];
  districts: string[] = [];
  subDistricts: string[] = [];

  ngOnInit() {
    // โหลดข้อมูลที่อยู่ประเทศไทย
    this.addressService.getThaiAddresses().subscribe({
      next: (data) => {
        this.allAddresses = data;
        this.provinces = [...new Set(data.map(item => item.province))].sort();
        
        // ถ้าเปิดมาพร้อมกับมีข้อมูลเดิม ให้เซ็ต Dropdown ทันที
        if (this.addressData && this.isOpen) {
          this.setupAddressDropdowns();
        }
      }
    });
  }

  // ⭐️ 4. อัปเดตข้อมูลเมื่อเปิด Modal
  ngOnChanges(changes: SimpleChanges) {
    if (changes['isOpen'] && this.isOpen) {
      if (this.addressData) {
        // กรณีแก้ไขที่อยู่เดิม
        this.formData = { ...this.addressData };
        if (this.allAddresses.length > 0) {
          this.setupAddressDropdowns();
        }
      } else {
        // กรณีเพิ่มที่อยู่ใหม่ (เคลียร์ค่า)
        this.formData = {
          id: 0,
          receiverName: '',
          phoneNumber: '',
          addressLine: '',
          subDistrict: null as any,
          district: null as any,
          province: null as any,
          postalCode: '',
          isDefault: true
        };
        this.districts = [];
        this.subDistricts = [];
      }
    }
  }

  // ==========================================
  // ⭐️ 5. ลอจิกจัดการ Dropdown (เหมือนหน้า Profile)
  // ==========================================
  setupAddressDropdowns() {
    const prov = this.formData.province;
    const dist = this.formData.district;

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
    this.formData.district = null as any;
    this.formData.subDistrict = null as any;
    this.formData.postalCode = '';
    this.districts = [];
    this.subDistricts = [];

    const selectedProv = this.formData.province;
    if (selectedProv) {
      const filtered = this.allAddresses.filter(a => a.province === selectedProv);
      this.districts = [...new Set(filtered.map(a => a.district))].sort();
    }
  }

  onDistrictChange() {
    this.formData.subDistrict = null as any;
    this.formData.postalCode = '';
    this.subDistricts = [];

    const selectedProv = this.formData.province;
    const selectedDist = this.formData.district;

    if (selectedDist) {
      const filtered = this.allAddresses.filter(a => a.province === selectedProv && a.district === selectedDist);
      this.subDistricts = [...new Set(filtered.map(a => a.subDistrict))].sort();
    }
  }

  onSubDistrictChange() {
    const selectedProv = this.formData.province;
    const selectedDist = this.formData.district;
    const selectedSub = this.formData.subDistrict;

    if (selectedSub) {
      const match = this.allAddresses.find(a => 
        a.province === selectedProv && 
        a.district === selectedDist && 
        a.subDistrict === selectedSub
      );
      if (match) {
        this.formData.postalCode = match.zipCode; 
      }
    } else {
      this.formData.postalCode = '';
    }
  }

  // ==========================================
  onSubmit() {
    if (!this.formData.receiverName || !this.formData.phoneNumber || !this.formData.province) return;
    this.save.emit(this.formData);
  }

  onClose() {
    this.close.emit();
  }
}