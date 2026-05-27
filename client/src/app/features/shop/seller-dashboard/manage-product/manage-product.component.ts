import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router'; // ⭐️ 1. นำเข้า Route Modules
import { Product, ProductStatus } from '../../../../shared/models/Product';
import { Category } from '../../../../shared/models/Category';
import { ProductService } from '../../../../core/services/product.service';
import { CategoryService } from '../../../../core/services/category.service';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-manage-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], // ⭐️ 2. เติม RouterModule เผื่อปุ่มกดย้อนกลับ
  templateUrl: './manage-product.component.html',
  styleUrls: ['./manage-product.component.scss'],
})
export class ManageProductComponent implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private cdr = inject(ChangeDetectorRef);
  private route = inject(ActivatedRoute); // ⭐️ 3. Inject ActivatedRoute เพื่ออ่านค่า URL
  private router = inject(Router);         // ⭐️ 4. Inject Router เพื่อสั่งเด้งหน้า

  categories: Category[] = [];
  products: Product[] = [];
  returnUrl: string | null = null;  

  isShowingForm = false;
  editingProductId: number | null = null;

  selectedFiles: File[] = [];
  imagePreviews: string[] = [];


  productForm = {
    name: '',
    description: '',
    price: null as number | null,
    originalPrice: null as number | null, 
    conditionGrade: '', 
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
    // ⭐️ 5. ตรงนี้คือจุดส่งเข้าหน้าสร้างทันที: 
    // ถ้าพบว่ามี ?returnUrl=... แนบมาด้วย ให้เปิดหน้าต่างฟอร์มกรอกข้อมูลทิ้งไว้รอเลยครับ
    const returnUrl = this.route.snapshot.queryParams['returnUrl'];
    if (returnUrl) {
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
      // ถ้ามาจากหน้าแลกของ (มี returnUrl) กดยกเลิกแล้วให้โดดกลับทันที
      this.router.navigateByUrl(this.returnUrl);
    } else {
      // ถ้าเปิดฟอร์มขึ้นมาเองปกติ กดยกเลิกก็แค่ปิดฟอร์มลงไป
      this.toggleForm();
    }
  }
  editProduct(product: Product) {
    this.editingProductId = product.id;
    const matchedCategory = this.categories.find(c => c.categoryName === product.categoryName);

    this.productForm = {
      name: product.name,
      description: product.description || '',
      price: product.price,
      originalPrice: product.originalPrice || null,
      conditionGrade: product.conditionGrade || '',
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
    if (!this.productForm.conditionGrade || this.productForm.conditionGrade.trim() === '') {
      alert('กรุณาระบุสภาพสินค้าครับ (เช่น 95%, มีรอยขีดข่วน)');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.productForm.name);
    formData.append('categoryId', this.productForm.categoryId?.toString() || '');
    formData.append('price', this.productForm.price?.toString() || '0');
    formData.append('quantity', this.productForm.quantity.toString());
    formData.append('conditionGrade', this.productForm.conditionGrade);
    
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

          // ⭐️ 6. ตรงนี้คือจุดขากลับหลังสร้างเสร็จ:
          // ตรวจสอบว่ามีการฝากทางกลับมาไหม ถ้ามีให้โดดกลับหน้ารายละเอียดทันที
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

    this.productForm = {
      name: '',
      description: '',
      price: null,
      originalPrice: null,
      conditionGrade: '',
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