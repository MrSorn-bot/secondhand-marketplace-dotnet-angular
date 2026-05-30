import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../shared/models/Product';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component'; 

@Component({
  selector: 'app-home',
  standalone: true,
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

  // ⭐️ เปลี่ยนตัวแปรให้เข้ากับระบบมือสอง
  exchangeableProducts: Product[] = [];
  latestProducts: Product[] = [];

  ngOnInit(): void {
    this.loadAllProducts();
  }

  loadAllProducts() {
    this.isLoading = true; 
    
    this.productService.getProducts().subscribe({
      next: (res: any) => {
        const data = Array.isArray(res) ? res : (res.data || []);
        
        // กรองเอาเฉพาะสินค้าที่ "กำลังขาย" (status 0 = Active) และของยังมีในสต๊อก
        this.products = data.filter((p: Product) => p.status === 0 && p.quantity > 0);
        
        // ดึงชื่อหมวดหมู่ทั้งหมดแบบไม่ซ้ำกัน
        const allCategories = this.products.map(p => p.categoryName).filter(c => !!c);
        this.categories = [...new Set(allCategories)] as string[];

        // ⭐️ โซนที่ 1: ดึงเฉพาะสินค้าที่เจ้าของ "เปิดรับแลก"
        this.exchangeableProducts = this.products
          .filter(p => p.exchangeAvailable === true)
          .slice(0, 15);
          
        // ⭐️ โซนที่ 2: ดึงสินค้ามาใหม่ล่าสุด (เรียงตามลำดับที่ดึงมา 4 ชิ้นแรก)
        this.latestProducts = this.products.slice(0, 15);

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