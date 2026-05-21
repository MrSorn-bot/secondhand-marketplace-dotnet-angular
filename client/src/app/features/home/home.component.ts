import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../shared/models/Product';
// ⭐️ 1. นำเข้า Component การ์ดที่เราเพิ่งสร้าง
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component'; 

@Component({
  selector: 'app-home',
  standalone: true,
  // ⭐️ 2. ใส่ชื่อ Component การ์ดลงใน imports
  imports: [CommonModule, ProductCardComponent], 
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef); 
  
  products: Product[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadAllProducts();
  }

  loadAllProducts() {
    this.isLoading = true; 
    
    this.productService.getProducts().subscribe({
      next: (res: any) => {
        if (Array.isArray(res)) {
          this.products = res;
        } else {
          this.products = res.data || []; 
        }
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
}