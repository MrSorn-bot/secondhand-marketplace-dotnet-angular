import { Component, EventEmitter, Input, Output, OnInit, OnChanges, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Address } from '../../models/Address';

@Component({
  selector: 'app-address-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './address-modal.component.html'
})
export class AddressModalComponent implements OnInit, OnChanges {
  private fb = inject(FormBuilder);

  // 1. รับค่าการควบคุมจากหน้าต่างแม่
  @Input() isOpen = false;
  @Input() addressData: Address | null = null; // ถ้าส่งมาแสดงว่าเป็นโหมด "แก้ไข" ถ้าเป็น null คือ "สร้างใหม่"

  // 2. ส่งสัญญาณกลับเมื่อกดบันทึกหรือปิด
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();

  addressForm!: FormGroup;

  ngOnInit() {
    this.initForm();
  }

  // คอยดักจับการเปลี่ยนแปลงเวลาหน้าต่างแม่ส่งข้อมูล Address ตัวใหม่มาให้แก้ไข
  ngOnChanges(changes: SimpleChanges) {
    if (changes['addressData'] && this.addressForm) {
      if (this.addressData) {
        this.addressForm.patchValue(this.addressData);
      } else {
        this.addressForm.reset({ id: 0, isDefault: false });
      }
    }
  }

  initForm() {
    this.addressForm = this.fb.group({
      id: [0],
      receiverName: ['', Validators.required],
      phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{9,10}$')]],
      addressLine: ['', Validators.required],
      subDistrict: ['', Validators.required],
      district: ['', Validators.required],
      province: ['', Validators.required],
      postalCode: ['', [Validators.required, Validators.pattern('^[0-9]{5}$')]],
      isDefault: [false]
    });
  }

  onSubmit() {
    if (this.addressForm.valid) {
      this.save.emit(this.addressForm.value); // ส่งข้อมูลที่กรอกเรียบร้อยกลับไปให้หน้าแม่ดำเนินการต่อ
    } else {
      this.addressForm.markAllAsTouched(); // ไฮไลท์สีแดงตรงช่องที่กรอกไม่ครบ
    }
  }
}