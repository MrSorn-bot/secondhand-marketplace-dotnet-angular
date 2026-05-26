import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../shared/models/Product';
import { ImageHelper } from '../../shared/helper/image.helper';
import { CartService } from '../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { AccountService } from '../../core/services/account.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  private cartService = inject(CartService);
  private toastr = inject(ToastrService);
  private router = inject(Router);
  private accountService = inject(AccountService);
  
  product?: Product;
  isLoading = true;
  
  images: string[] = [];
  mainImage: string = ''; 

  addToCart() {
    if (!this.accountService.currentUser()) {
      this.router.navigate(['/account/login'], { 
        queryParams: { returnUrl: this.router.url } 
      });
      return;  
    }

    if (this.product) {
      const currentCart = this.cartService.cart();
      const existingItem = currentCart?.cartItems?.find((x: any) => x.productId === this.product?.id);
      
      const currentQuantityInCart = existingItem ? existingItem.quantity : 0;

      if (currentQuantityInCart >= this.product.quantity) {
        if (currentQuantityInCart > 0) {
           this.toastr.error(`คุณมีสินค้านี้ในตะกร้าครบตามจำนวนสต๊อกแล้ว (${this.product.quantity} ชิ้น)`, 'เพิ่มไม่ได้');
        } else {
           this.toastr.error('ขออภัย สินค้านี้หมดชั่วคราว', 'สินค้าหมด');
        }
        return;
      }

      this.cartService.addItemToCart(this.product.id, 1);
      this.toastr.success(`เพิ่ม ${this.product.name} ลงตะกร้าแล้ว`, 'สำเร็จ!');
    }
  }
  
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(+id);
    } else {
      this.isLoading = false; 
      this.cdr.detectChanges();
    }
  }

  loadProduct(id: number) {
    this.productService.getProduct(id).subscribe({
      next: (res) => {
        try {
          this.product = res;
          this.setupGallery(this.product?.imageUrl); 
        } catch (e) {
          console.error('เกิดข้อผิดพลาดตอนจัดการรูปภาพ:', e);
        }
        this.isLoading = false;  
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('ยิง API ไม่สำเร็จ:', err);
        this.isLoading = false; 
        this.cdr.detectChanges();
      }
    });
  }

  setupGallery(imageUrlStr: string | null | undefined) {
    if (!imageUrlStr || imageUrlStr.trim() === '') {
      this.mainImage = ImageHelper.getPrimaryImageUrl(null);
      this.images = [this.mainImage];
      return;
    }
    const rawImages = imageUrlStr.split(',');
    this.images = rawImages.map(img => ImageHelper.getPrimaryImageUrl(img.trim()));
    this.mainImage = this.images[0];
  }

  changeMainImage(img: string) {
    this.mainImage = img;
  }

  // ⭐️ เพิ่มฟังก์ชันคำนวณส่วนลด
  getDiscountPercentage(): number {
    if (!this.product?.originalPrice || this.product.originalPrice <= this.product.price) return 0;
    const discount = this.product.originalPrice - this.product.price;
    return Math.round((discount / this.product.originalPrice) * 100);
  }
}