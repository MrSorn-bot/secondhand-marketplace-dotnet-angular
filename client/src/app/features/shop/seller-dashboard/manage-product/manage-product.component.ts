import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router'; 
import { Product, ProductStatus } from '../../../../shared/models/Product';
import { Category } from '../../../../shared/models/Category';
import { ProductService } from '../../../../core/services/product.service';
import { CategoryService } from '../../../../core/services/category.service';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-manage-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './manage-product.component.html',
  styleUrls: ['./manage-product.component.scss'],
})
export class ManageProductComponent implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private cdr = inject(ChangeDetectorRef);
  private route = inject(ActivatedRoute); 
  private router = inject(Router);        

  categories: Category[] = [];
  products: Product[] = [];
  returnUrl: string | null = null;  

  isShowingForm = false;
  editingProductId: number | null = null;

  selectedFiles: File[] = [];
  imagePreviews: string[] = [];

  // ⭐️ ตัวแปรสำหรับรับค่าระยะเวลาการใช้งาน
  usageYears: number | null = null;
  usageMonths: number | null = null;
  usageDays: number | null = null;

  productForm = {
    name: '',
    description: '',
    price: null as number | null,
    originalPrice: null as number | null, 
    conditionGrade: '100', 
    defectDescription: '', 
    usageDuration: '', 
    isAccessoriesComplete: false, 
    hasWarranty: false, 
    exchangeAvailable: false,
    exchangePreference: '', 
    status: ProductStatus.Active as number | string, 
    quantity: 1, 
    categoryId: null as number | null,
    imageUrl: '',
  };

  isAddingNewCategory = false;
  newCategoryName = '';

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
    
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'];
    if (this.returnUrl) {
      this.isShowingForm = true;
    }
  }

  loadProducts() {
    this.productService.getSellerProducts().subscribe({
      next: (res: any) => {
        this.products = res.data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('โหลดสินค้าไม่สำเร็จ', err),
    });
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (res) => {
        this.categories = res;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('โหลดหมวดหมู่ไม่สำเร็จ', err),
    });
  }

  toggleNewCategoryMode() {
    this.isAddingNewCategory = !this.isAddingNewCategory;
    this.newCategoryName = '';
  }

  saveNewCategory() {
    if (!this.newCategoryName || this.newCategoryName.trim() === '') {
      alert('กรุณากรอกชื่อหมวดหมู่ที่ต้องการเพิ่มครับ');
      return;
    }

    const newCategoryData = { categoryName: this.newCategoryName.trim() };

    this.categoryService.createCategory(newCategoryData).subscribe({
      next: (res) => {
        this.categories.push(res);
        this.productForm.categoryId = res.id;
        this.isAddingNewCategory = false;
        this.newCategoryName = '';
        this.cdr.detectChanges();
        alert('✅ เพิ่มหมวดหมู่ใหม่สำเร็จ!');
      },
      error: (err) => alert('เกิดข้อผิดพลาดในการเพิ่มหมวดหมู่: ' + (err.error?.message || '')),
    });
  }

  toggleForm() {
    this.isShowingForm = !this.isShowingForm;
    if (!this.isShowingForm) {
      this.resetForm();
    }
  }

  onCancel() {
    if (this.returnUrl) {
      this.router.navigateByUrl(this.returnUrl);
    } else {
      this.toggleForm();
    }
  }

  // ⭐️ ฟังก์ชันอัปเดตข้อความระยะเวลาใช้งาน (เรียกตอนพิมพ์ช่อง วัน/เดือน/ปี)
  updateUsageDuration() {
    let durationStr = '';
    
    // รวมข้อความเฉพาะค่าที่ถูกต้อง (ปล่อยให้พิมพ์เกินเพื่อโชว์กรอบแดงใน HTML)
    if (this.usageYears && this.usageYears > 0) durationStr += `${this.usageYears} ปี `;
    if (this.usageMonths && this.usageMonths > 0) durationStr += `${this.usageMonths} เดือน `;
    if (this.usageDays && this.usageDays > 0) durationStr += `${this.usageDays} วัน`;

    this.productForm.usageDuration = durationStr.trim();
  }

  editProduct(product: Product) {
    this.editingProductId = product.id;
    const matchedCategory = this.categories.find(c => c.categoryName === product.categoryName);

    let cleanCondition = '100';
    if (product.conditionGrade) {
      cleanCondition = product.conditionGrade.replace(/[^0-9]/g, '');
    }

    this.productForm = {
      name: product.name,
      description: product.description || '',
      price: product.price,
      originalPrice: product.originalPrice || null,
      conditionGrade: cleanCondition || '100', 
      defectDescription: product.defectDescription || '',
      usageDuration: product.usageDuration || '',
      isAccessoriesComplete: product.isAccessoriesComplete || false,
      hasWarranty: product.hasWarranty || false,
      exchangeAvailable: product.exchangeAvailable,
      exchangePreference: product.exchangePreference || '',
      status: product.status, 
      quantity: product.quantity, 
      categoryId: product.categoryId || matchedCategory?.id || null, 
      imageUrl: product.imageUrl || '',
    };

    this.usageYears = null;
    this.usageMonths = null;
    this.usageDays = null;
    
    if (product.usageDuration) {
      const yearMatch = product.usageDuration.match(/(\d+)\s*ปี/);
      const monthMatch = product.usageDuration.match(/(\d+)\s*เดือน/);
      const dayMatch = product.usageDuration.match(/(\d+)\s*วัน/);

      if (yearMatch) this.usageYears = parseInt(yearMatch[1], 10);
      if (monthMatch) this.usageMonths = parseInt(monthMatch[1], 10);
      if (dayMatch) this.usageDays = parseInt(dayMatch[1], 10);
    }

    this.selectedFiles = [];
    this.imagePreviews = [];
    this.isShowingForm = true;
    this.cdr.detectChanges();
  }

  deleteProduct(id: number) {
    if (confirm('คุณแน่ใจหรือไม่ว่าต้องการลบสินค้านี้? ข้อมูลจะไม่สามารถกู้คืนได้')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          alert('ลบสินค้าสำเร็จ!');
          this.loadProducts();
        },
        error: (err) => alert('เกิดข้อผิดพลาดในการลบสินค้า: ' + (err.error?.message || '')),
      });
    }
  }

  onFileSelected(event: any) {
    const files: FileList = event.target.files;

    if (files && files.length > 0) {
      // ⭐️ ดักจับจำนวนรูป ถ้าเลือกเกิน 10 รูป ให้แจ้งเตือนและยกเลิก
      if (files.length > 10) {
        alert('❌ ไม่สามารถอัปโหลดได้! กรุณาเลือกรูปภาพไม่เกิน 10 รูปครับ');
        event.target.value = ''; // เคลียร์ค่าที่เลือกมา
        this.selectedFiles = [];
        this.imagePreviews = [];
        this.cdr.detectChanges();
        return; // หยุดการทำงาน
      }

      this.selectedFiles = Array.from(files);
      this.imagePreviews = [];

      let loadedCount = 0;
      for (let file of this.selectedFiles) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.imagePreviews.push(e.target.result);
          loadedCount++;
          if (loadedCount === this.selectedFiles.length) {
            this.cdr.detectChanges();
          }
        };
        reader.readAsDataURL(file);
      }
    } else {
      this.selectedFiles = [];
      this.imagePreviews = [];
      this.cdr.detectChanges();
    }
  }

  getFullImageUrl(path: string): string {
    if (!path || path.trim() === '') return '';
    if (path.startsWith('http')) return path;
    const domain = environment.baseUrl.replace(/\/api\/?$/, '/');
    const cleanPath = path.startsWith('/') ? path.substring(1) : path;
    return domain + cleanPath;
  }

  getOldImages(): string[] {
    if (!this.productForm.imageUrl) return [];
    return this.productForm.imageUrl.split(',').filter((url) => url.trim() !== '');
  }

  onSubmit() {
    if (!this.productForm.categoryId) {
      alert('กรุณาเลือกหมวดหมู่สินค้าครับ');
      return;
    }
    if (!this.productForm.conditionGrade || this.productForm.conditionGrade.toString().trim() === '') {
      alert('กรุณาระบุสภาพสินค้าครับ');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.productForm.name);
    formData.append('categoryId', this.productForm.categoryId?.toString() || '');
    formData.append('price', this.productForm.price?.toString() || '0');
    formData.append('quantity', this.productForm.quantity.toString());
    formData.append('conditionGrade', this.productForm.conditionGrade.toString()); 
    
    formData.append('isAccessoriesComplete', this.productForm.isAccessoriesComplete.toString());
    formData.append('hasWarranty', this.productForm.hasWarranty.toString());
    formData.append('exchangeAvailable', this.productForm.exchangeAvailable.toString());
    
    if (this.productForm.originalPrice) formData.append('originalPrice', this.productForm.originalPrice.toString());
    if (this.productForm.description) formData.append('description', this.productForm.description);
    if (this.productForm.defectDescription) formData.append('defectDescription', this.productForm.defectDescription);
    if (this.productForm.usageDuration) formData.append('usageDuration', this.productForm.usageDuration);
    if (this.productForm.exchangeAvailable && this.productForm.exchangePreference) {
      formData.append('exchangePreference', this.productForm.exchangePreference);
    }

    for (let file of this.selectedFiles) {
      formData.append('Files', file);
    }

    if (this.editingProductId) {
      this.productService.updateProduct(this.editingProductId, formData).subscribe({
        next: () => {
          this.isShowingForm = false;
          this.loadProducts();
          this.resetForm();
          setTimeout(() => alert('🎉 แก้ไขสินค้าสำเร็จแล้ว!'), 100);
        },
        error: (err) => alert('เกิดข้อผิดพลาด: ' + (err.error?.message || '')),
      });
    } else {
      if (this.selectedFiles.length === 0) {
        alert('กรุณาแนบรูปภาพสินค้าอย่างน้อย 1 รูปครับ');
        return;
      }
      this.productService.createProduct(formData).subscribe({
        next: () => {
          this.isShowingForm = false;
          this.loadProducts();
          this.resetForm();

          const returnUrl = this.route.snapshot.queryParams['returnUrl'];
          if (returnUrl) {
            alert('🎉 เพิ่มสินค้าชิ้นแรกของคุณเข้าคลังสำเร็จแล้ว! ระบบกำลังพากลับไปหน้าทำรายการแลกเปลี่ยนเดิมครับ...');
            this.router.navigateByUrl(returnUrl);
          } else {
            setTimeout(() => alert('🎉 เพิ่มสินค้าเข้าสู่ระบบสำเร็จแล้ว!'), 100);
          }
        },
        error: (err) => alert('เกิดข้อผิดพลาด: ' + (err.error?.message || '')),
      });
    }
  }

  resetForm() {
    this.editingProductId = null;
    this.selectedFiles = [];
    this.imagePreviews = [];
    this.isAddingNewCategory = false;
    this.newCategoryName = '';
    
    this.usageYears = null;
    this.usageMonths = null;
    this.usageDays = null;

    this.productForm = {
      name: '',
      description: '',
      price: null,
      originalPrice: null,
      conditionGrade: '100', 
      defectDescription: '',
      usageDuration: '',
      isAccessoriesComplete: false,
      hasWarranty: false,
      exchangeAvailable: false,
      exchangePreference: '',
      status: ProductStatus.Active as number | string,
      quantity: 1,
      categoryId: null,
      imageUrl: '',
    };
  }
}