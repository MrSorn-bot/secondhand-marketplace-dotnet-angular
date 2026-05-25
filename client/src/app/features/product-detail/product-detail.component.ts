import { Component, OnInit, inject,ChangeDetectorRef } from '@angular/core';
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
  
  // ตัวแปรสำหรับทำแกลเลอรีรูปภาพ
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
      
      // หาจำนวนที่อยู่ในตะกร้า (ถ้าไม่มีก็คือ 0)
      const currentQuantityInCart = existingItem ? existingItem.quantity : 0;

      // ⭐️ 2. เช็คสต๊อก! (จำนวนในตะกร้า + 1 ที่กำลังจะกด) เกินสต๊อกจริงไหม?
      if (currentQuantityInCart >= this.product.quantity) {
        if (currentQuantityInCart > 0) {
           this.toastr.error(`คุณมีสินค้านี้ในตะกร้าครบตามจำนวนสต๊อกแล้ว (${this.product.quantity} ชิ้น)`, 'เพิ่มไม่ได้');
        } else {
           this.toastr.error('ขออภัย สินค้านี้หมดชั่วคราว', 'สินค้าหมด');
        }
        return; // ตัดจบ ไม่เรียก API
      }

      // ⭐️ 3. ถ้าไม่เกิน ก็เพิ่มลงตะกร้าตามปกติ
      this.cartService.addItemToCart(this.product.id, 1);
      this.toastr.success(`เพิ่ม ${this.product.name} ลงตะกร้าแล้ว`, 'สำเร็จ!');
    }
  }
  
 ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    console.log('🔗 1. เลข ID จาก URL คือ:', id); // ดักดูว่าได้ ID ไหม

    if (id) {
      this.loadProduct(+id);
    } else {
      console.log('❌ ไม่พบ ID ใน URL ระบบเลยไม่ยิง API');
      this.isLoading = false; 
      this.cdr.detectChanges();
    }
  }

  loadProduct(id: number) {
    console.log('📡 2. กำลังเริ่มดึงข้อมูลสินค้า ID:', id);

    this.productService.getProduct(id).subscribe({
      next: (res) => {
        
        try {
          this.product = res;
          this.setupGallery(this.product?.imageUrl); 
        } catch (e) {
          console.error('❌ บัคซ่อนตัวอยู่ตรงนี้! เกิดข้อผิดพลาดตอนจัดการรูปภาพ:', e);
        }

        this.isLoading = false;  
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('❌ 4. พัง! ยิง API ไม่สำเร็จ:', err);
        this.isLoading = false; 
        this.cdr.detectChanges();
      }
    });
  }
  // ⭐️ ฟังก์ชันจัดการหั่นรูปภาพ
  setupGallery(imageUrlStr: string | null | undefined) {
    if (!imageUrlStr || imageUrlStr.trim() === '') {
      this.mainImage = ImageHelper.getPrimaryImageUrl(null);
      this.images = [this.mainImage];
      return;
    }

    // หั่นด้วยคอมม่า แล้วเอาแต่ละก้อนไปผ่าน ImageHelper เพื่อแปลงเป็น URL ที่สมบูรณ์
    const rawImages = imageUrlStr.split(',');
    this.images = rawImages.map(img => ImageHelper.getPrimaryImageUrl(img.trim()));
    
    // ตั้งรูปแรกเป็นรูปหลัก
    this.mainImage = this.images[0];
  }

  // ฟังก์ชันเปลี่ยนรูปหลักเวลาคลิกที่รูปเล็ก
  changeMainImage(img: string) {
    this.mainImage = img;
  }
}