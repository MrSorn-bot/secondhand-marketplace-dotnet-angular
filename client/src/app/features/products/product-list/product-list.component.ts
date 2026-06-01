import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator'; 
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../shared/models/Product';

// ⭐️ สร้างคลาสสำหรับเก็บเงื่อนไขการค้นหาและแบ่งหน้า
export class ShopParams {
  pageIndex = 1;
  pageSize = 10;
  search = '';
  category = '';
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent, MatPaginatorModule], 
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef); 
  
  products: Product[] = [];
  isLoading = true;

  // ⭐️ เรียกใช้คลาส Params ก้อนเดียว
  shopParams = new ShopParams();
  totalItems = 0;
  pageSizeOptions = [10, 20, 50]; 

  categories: string[] = [];
  categorySearchTerm: string = '';

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading = true; 
    
    // ⭐️ ส่ง shopParams ก้อนเดียวเข้าไปใน Service (แก้ปัญหา Expected 0-1 arguments)
    this.productService.getProducts(this.shopParams).subscribe({
      next: (res: any) => {
        this.products = res.data;
        this.totalItems = res.count; 
        this.shopParams.pageIndex = res.pageIndex;
        this.shopParams.pageSize = res.pageSize;
        
        // ดึงหมวดหมู่ (ดึงชั่วคราวจากข้อมูลที่ได้มา)
        const allCategories = this.products.map(p => p.categoryName).filter(c => !!c);
        this.categories = [...new Set(allCategories)] as string[];

        this.isLoading = false;
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error('ไม่สามารถโหลดข้อมูลได้:', err);
        this.isLoading = false;
        this.cdr.detectChanges(); 
      }
    });
  }

  handlePageEvent(event: PageEvent) {
    this.shopParams.pageIndex = event.pageIndex + 1; // API เราหน้าแรกเริ่มที่ 1
    this.shopParams.pageSize = event.pageSize;
    this.loadProducts();
  }

  // ⭐️ ฟังก์ชันเวลากดค้นหา หรือเลือกหมวดหมู่ ให้เริ่มหาใหม่ตั้งแต่หน้าแรก
  onSearchOrFilterChange() {
    this.shopParams.pageIndex = 1;
    this.loadProducts();
  }

  get filteredCategories(): string[] {
    if (!this.categorySearchTerm) return this.categories;
    return this.categories.filter(c => 
      c.toLowerCase().includes(this.categorySearchTerm.toLowerCase())
    );
  }

  toggleCategory(category: string) {
    this.shopParams.category = this.shopParams.category === category ? '' : category;
    this.onSearchOrFilterChange(); 
  }
}