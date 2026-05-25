import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ⭐️ เพิ่ม FormsModule สำหรับช่องค้นหา
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../shared/models/Product';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component'; 

@Component({
  selector: 'app-home',
  standalone: true,
  // ⭐️ อย่าลืมใส่ FormsModule
  imports: [CommonModule, FormsModule, ProductCardComponent], 
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef); 
  
  products: Product[] = [];
  isLoading = true;

  // --- ตัวแปรสำหรับระบบค้นหาและกรอง ---
  filteredProducts: Product[] = [];
  searchTerm: string = '';
  
  categories: string[] = [];
  categorySearchTerm: string = '';
  selectedCategory: string = '';

  // --- ตัวแปรสำหรับโซนแยกสภาพสินค้า ---
  newConditionProducts: Product[] = [];
  secondHandProducts: Product[] = [];

  ngOnInit(): void {
    this.loadAllProducts();
  }

  loadAllProducts() {
    this.isLoading = true; 
    
    this.productService.getProducts().subscribe({
      next: (res: any) => {
        const data = Array.isArray(res) ? res : (res.data || []);
        
        // กรองเอาเฉพาะสินค้าที่ "กำลังขาย" (สมมติว่า status 0 คือ Active)
        this.products = data.filter((p: Product) => p.status === 0);
        
        // ดึงชื่อหมวดหมู่ทั้งหมดแบบไม่ซ้ำกัน
        const allCategories = this.products.map(p => p.categoryName).filter(c => !!c);
        this.categories = [...new Set(allCategories)] as string[];

        this.newConditionProducts = this.products
          .filter(p => p.condition === 'มือหนึ่ง')
          .slice(0, 4);
          
        this.secondHandProducts = this.products
          .filter(p => p.condition === 'มือสอง')
          .slice(0, 4);

        this.applyFilters();
        
        this.isLoading = false;
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error('ไม่สามารถโหลดข้อมูลสินค้าได้:', err);
        this.isLoading = false;
        this.cdr.detectChanges(); 
      }
    });
  }

  get filteredCategories(): string[] {
    if (!this.categorySearchTerm) return this.categories;
    return this.categories.filter(c => 
      c.toLowerCase().includes(this.categorySearchTerm.toLowerCase())
    );
  }

  toggleCategory(category: string) {
    if (this.selectedCategory === category) {
      this.selectedCategory = ''; // กดซ้ำเพื่อยกเลิก
    } else {
      this.selectedCategory = category;
    }
    this.applyFilters();
  }

  applyFilters() {
    let result = this.products;

    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(term));
    }

    if (this.selectedCategory) {
      result = result.filter(p => p.categoryName === this.selectedCategory);
    }

    this.filteredProducts = result;
  }
}