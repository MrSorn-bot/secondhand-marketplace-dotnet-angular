import { Component, OnInit, inject,ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../shared/models/Product';
import { ImageHelper } from '../../shared/helper/image.helper';
import { CartService } from '../../core/services/cart.service';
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

  product?: Product;
  isLoading = true;
  
  // ตัวแปรสำหรับทำแกลเลอรีรูปภาพ
  images: string[] = [];
  mainImage: string = ''; 


  addToCart() {
    if (this.product) {
      this.cartService.addItemToCart(this.product.id, 1);
      alert('เพิ่มสินค้าลงตะกร้าแล้ว!'); // (เดี๋ยวเราค่อยเปลี่ยนเป็น Toast สวยๆ ทีหลังได้ครับ)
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
        console.log('✅ 3. ได้ข้อมูลจาก API แล้ว:', res);
        
        // ⭐️ ใช้ try-catch ครอบเอาไว้ ถ้า setupGallery พัง มันจะได้แจ้งเตือนและไม่ค้าง!
        try {
          this.product = res;
          // ลองเช็คด้วยว่า หลังบ้านส่งตัวแปรชื่อ imageUrl หรือ pictureUrl มาให้?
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