import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core'; // ⭐️ นำเข้า ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../shared/models/Product';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef); // ⭐️ Inject ตัวช่วยวาดหน้าจอ
  
  products: Product[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadAllProducts();
  }

  loadAllProducts() {
    this.isLoading = true; // เผื่อมีการโหลดซ้ำ จะได้ขึ้นวงกลมหมุน
    
    this.productService.getProducts().subscribe({
      next: (res: any) => {
        // ⭐️ ดักไว้เผื่อ Backend ลืมห่อ Pagination (ส่งอาเรย์มาตรงๆ)
        if (Array.isArray(res)) {
          this.products = res;
        } else {
          this.products = res.data || []; 
        }
        
        this.isLoading = false;
        this.cdr.detectChanges(); // ⭐️ บังคับให้ Angular ปิดตัวโหลดและวาดหน้าจอทันที
      },
      error: (err) => {
        console.error('ไม่สามารถโหลดข้อมูลสินค้าได้:', err);
        this.isLoading = false;
        this.cdr.detectChanges(); // ⭐️ ต่อให้ Error ก็ต้องสั่งปิดตัวโหลดด้วย!
      }
    });
  }
}