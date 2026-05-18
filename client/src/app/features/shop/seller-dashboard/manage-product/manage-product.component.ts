import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../../core/services/product.service';
import { Category } from '../../../../shared/models/Category';
import { Product } from '../../../../shared/models/Product';

@Component({
  selector: 'app-manage-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-product.component.html',
  styleUrls: ['./manage-product.component.scss']
})
export class ManageProductComponent implements OnInit {
  private productService = inject(ProductService);
  
  categories: Category[] = [];
  products: Product[] = []; // ⭐️ ตัวแปรเก็บรายการสินค้าสำหรับแสดงในตาราง
  
  isShowingForm = false; // ⭐️ ตัวแปรควบคุมการสลับหน้า (false = โชว์ตาราง, true = โชว์ฟอร์ม)

  productForm = {
    name: '', description: '', price: null, condition: 'มือสอง',
    exchangeAvailable: false, status: 'Active', quantity: 1, categoryId: null, imageUrl: ''
  };

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts(); // ⭐️ โหลดสินค้าตอนเปิดหน้ามาเลย
  }

  // ดึงรายการสินค้ามาแสดงในตาราง
  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (res: any) => this.products = res.data, // ใช้ .data เพราะ API เราส่งกลับมาเป็น Pagination
      error: (err) => console.error('โหลดสินค้าไม่สำเร็จ', err)
    });
  }

  loadCategories() {
    this.productService.getCategories().subscribe({
      next: (res) => this.categories = res,
      error: (err) => console.error('โหลดหมวดหมู่ไม่สำเร็จ', err)
    });
  }

  // ⭐️ ฟังก์ชันสำหรับกดปุ่มสลับหน้าจอ
  toggleForm() {
    this.isShowingForm = !this.isShowingForm;
    if (!this.isShowingForm) {
      this.resetForm(); // ถ้ากดปิดฟอร์ม ให้เคลียร์ค่าทิ้งด้วย
    }
  }

  onSubmit() {
    if (!this.productForm.categoryId) {
      alert('กรุณาเลือกหมวดหมู่สินค้าครับ');
      return;
    }

    this.productService.createProduct(this.productForm).subscribe({
      next: (response) => {
        alert('🎉 เพิ่มสินค้าเข้าสู่ระบบสำเร็จแล้ว!');
        this.resetForm();
        this.loadProducts(); // ⭐️ ดึงข้อมูลใหม่เพื่อให้อัปเดตในตารางทันที
        this.isShowingForm = false; // ⭐️ กลับไปหน้าตาราง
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