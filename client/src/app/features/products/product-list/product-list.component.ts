import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator'; 
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/category.service'; 
import { Product } from '../../../shared/models/Product';
import { Category } from '../../../shared/models/Category'; 

export class ShopParams {
  pageIndex = 1;
  pageSize = 14;
  search = '';
  categoryId = 0;
  
  minPrice?: number;
  maxPrice?: number;
  isExchangeable: boolean = false;
  minCondition: number = 0;
  usageDuration: string = '';
  hasWarranty: boolean = false;
  hasBox: boolean = false;

  // ⭐️ 1. เพิ่มตัวแปรจังหวัด
  province: string = ''; 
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
  private categoryService = inject(CategoryService); 
  private cdr = inject(ChangeDetectorRef); 
  
  products: Product[] = [];
  isLoading = true;

  shopParams = new ShopParams();
  totalItems = 0;
  pageSizeOptions = [14, 21, 49, 98]; 

  categories: Category[] = []; 
  categorySearchTerm: string = '';

  productNameSuggestions: string[] = []; 
  showSuggestions: boolean = false;
  
  showAdvancedFilter: boolean = false;

  usageDurations = [
    { value: '', label: 'ทั้งหมด' },
    { value: '0-1', label: 'ไม่เกิน 1 เดือน (เหมือนใหม่)' },
    { value: '1-6', label: '1 - 6 เดือน' },
    { value: '6-12', label: '6 - 12 เดือน' },
    { value: '12+', label: '1 ปีขึ้นไป' }
  ];

  // ⭐️ 2. เพิ่มรายชื่อจังหวัด
  provinces: string[] = [
    'กรุงเทพมหานคร', 'กระบี่', 'กาญจนบุรี', 'กาฬสินธุ์', 'กำแพงเพชร', 'ขอนแก่น', 'จันทบุรี', 'ฉะเชิงเทรา', 'ชลบุรี', 'ชัยนาท', 'ชัยภูมิ', 'ชุมพร', 'เชียงราย', 'เชียงใหม่', 'ตรัง', 'ตราด', 'ตาก', 'นครนายก', 'นครปฐม', 'นครพนม', 'นครราชสีมา', 'นครศรีธรรมราช', 'นครสวรรค์', 'นนทบุรี', 'นราธิวาส', 'น่าน', 'บึงกาฬ', 'บุรีรัมย์', 'ปทุมธานี', 'ประจวบคีรีขันธ์', 'ปราจีนบุรี', 'ปัตตานี', 'พระนครศรีอยุธยา', 'พะเยา', 'พังงา', 'พัทลุง', 'พิจิตร', 'พิษณุโลก', 'เพชรบุรี', 'เพชรบูรณ์', 'แพร่', 'ภูเก็ต', 'มหาสารคาม', 'มุกดาหาร', 'แม่ฮ่องสอน', 'ยโสธร', 'ยะลา', 'ร้อยเอ็ด', 'ระนอง', 'ระยอง', 'ราชบุรี', 'ลพบุรี', 'ลำปาง', 'ลำพูน', 'เลย', 'ศรีสะเกษ', 'สกลนคร', 'สงขลา', 'สตูล', 'สมุทรปราการ', 'สมุทรสงคราม', 'สมุทรสาคร', 'สระแก้ว', 'สระบุรี', 'สิงห์บุรี', 'สุโขทัย', 'สุพรรณบุรี', 'สุราษฎร์ธานี', 'สุรินทร์', 'หนองคาย', 'หนองบัวลำภู', 'อ่างทอง', 'อำนาจเจริญ', 'อุดรธานี', 'อุตรดิตถ์', 'อุทัยธานี', 'อุบลราชธานี'
  ];

  ngOnInit(): void {
    this.loadCategories(); 
    this.loadProducts();
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (res: Category[]) => this.categories = res,
      error: (err) => console.error('โหลดหมวดหมู่ไม่สำเร็จ:', err)
    });
  }

  loadProducts() {
    this.isLoading = true; 
    
    this.productService.getProducts(this.shopParams).subscribe({
      next: (res: any) => {
        this.products = res.data;
        this.totalItems = res.count; 
        this.shopParams.pageIndex = res.pageIndex;
        this.shopParams.pageSize = res.pageSize;
        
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
    this.shopParams.pageIndex = event.pageIndex + 1; 
    this.shopParams.pageSize = event.pageSize;
    this.loadProducts();
  }

  onSearchOrFilterChange() {
    this.shopParams.pageIndex = 1;
    this.showSuggestions = false; 
    this.loadProducts();
  }

  onSearchInput() {
    const term = this.shopParams.search.trim().toLowerCase();
    
    if (!term) {
      this.showSuggestions = false;
      this.productNameSuggestions = [];
      return;
    }

    const uniqueNames = [...new Set(this.products.map(p => (p as any).name || (p as any).productName))];
    
    this.productNameSuggestions = uniqueNames
      .filter(name => name && name.toLowerCase().includes(term))
      .slice(0, 5); 

    this.showSuggestions = this.productNameSuggestions.length > 0;
  }

  selectSuggestion(name: string) {
    this.shopParams.search = name;
    this.showSuggestions = false;
    this.onSearchOrFilterChange(); 
  }

  hideSuggestions() {
    setTimeout(() => {
      this.showSuggestions = false;
    }, 200);
  }

  get filteredCategories(): Category[] {
    if (!this.categorySearchTerm) return this.categories;
    return this.categories.filter(c => 
      c.categoryName.toLowerCase().includes(this.categorySearchTerm.toLowerCase()) 
    );
  }

  toggleCategory(categoryId: number) {
    this.shopParams.categoryId = this.shopParams.categoryId === categoryId ? 0 : categoryId;
    this.onSearchOrFilterChange(); 
  }

  resetFilters() {
    this.shopParams = new ShopParams(); 
    this.categorySearchTerm = '';
    this.onSearchOrFilterChange();
  }
}