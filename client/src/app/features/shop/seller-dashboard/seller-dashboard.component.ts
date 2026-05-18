import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; // ⭐️ ต้องใช้สำหรับ [(ngModel)]
import { CommonModule } from '@angular/common';
import { ShopService } from '../../../core/services/shop.service';
import { Category } from '../../../shared/models/Category';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-seller-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule], 
  templateUrl: './seller-dashboard.component.html',
  styleUrls: ['./seller-dashboard.component.scss']
})
export class SellerDashboardComponent implements OnInit {
  shopService = inject(ShopService);
  productService = inject(ProductService);
  categories: Category[] = [];

  // ⭐️ เตรียมตัวแปรรับค่าจากฟอร์ม
  productForm = {
    name: '',
    description: '',
    price: null,
    condition: 'มือสอง',
    exchangeAvailable: false,
    status: 'Active',
    quantity: 1,
    categoryId: null, // ให้ผู้ใช้เลือก
    imageUrl: ''
  };

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {
    this.productService.getCategories().subscribe({
      next: (res) => this.categories = res,
      error: (err) => console.error('โหลดหมวดหมู่ไม่สำเร็จ', err)
    });
  }

  onSubmit() {
    // ⭐️ ตรวจสอบว่าเลือกหมวดหมู่หรือยัง
    if (!this.productForm.categoryId) {
      alert('กรุณาเลือกหมวดหมู่สินค้าครับ');
      return;
    }

    this.productService.createProduct(this.productForm).subscribe({
      next: (response) => {
        alert('🎉 สร้างสินค้าสำเร็จแล้ว!');
        console.log(response);
        // ล้างค่าฟอร์มหลังจากสร้างเสร็จ
        this.resetForm(); 
      },
      error: (err) => {
        console.error(err);
        alert('เกิดข้อผิดพลาด: ' + (err.error?.message || 'ไม่สามารถสร้างสินค้าได้'));
      }
    });
  }

  resetForm() {
    this.productForm = {
      name: '', description: '', price: null, condition: 'มือสอง',
      exchangeAvailable: false, status: 'Active', quantity: 1, categoryId: null, imageUrl: ''
    };
  }
}