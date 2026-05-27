import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

// นำเข้า Service และ Model
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { AccountService } from '../../core/services/account.service';
import { ExchangeService } from '../../core/services/exchange.service'; 
import { Product } from '../../shared/models/Product';
import { ImageHelper } from '../../shared/helper/image.helper';
import { ShopService } from '../../core/services/shop.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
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
  private exchangeService = inject(ExchangeService); 
  private shopService = inject(ShopService);

  product?: Product;
  isLoading = true;

  images: string[] = [];
  mainImage: string = ''; 

  // ตัวแปรสำหรับ Pop-up ขอแลกเปลี่ยน
  showExchangeModal = false;
  myProducts: any[] = [];
  selectedOfferedProductId: number | null = null;
  exchangeMessage: string = '';
  isSubmittingExchange = false;
  isMyProduct = false;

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
          
          if (this.accountService.currentUser()) {
            this.shopService.getMyShop().subscribe({
              next: (shop) => {
                if (shop && (shop.shopName === this.product?.shopName || shop.shopName === this.product?.shopName)) {
                  this.isMyProduct = true;
                }
              },
              error: () => {} 
            });
          }
        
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

  getDiscountPercentage(): number {
    if (!this.product?.originalPrice || this.product.originalPrice <= this.product.price) return 0;
    const discount = this.product.originalPrice - this.product.price;
    return Math.round((discount / this.product.originalPrice) * 100);
  }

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

  // 🔄 1. ฟังก์ชันหลักเมื่อกดปุ่ม "เสนอแลกเปลี่ยน"
  openExchangeModal() {
    if (!this.accountService.currentUser()) {
      this.router.navigate(['/account/login'], { queryParams: { returnUrl: this.router.url } });
      return;
    }

    this.shopService.getMyShop().subscribe({
      next: (shop) => {
        if (!shop) {
          this.handleAutoCreateShopAndRedirect();
        } else {
          this.loadSellerProductsForExchange();
        }
      },
      error: () => {
        this.handleAutoCreateShopAndRedirect();
      }
    });
  }

  // 🛠️ 2. ฟังก์ชันย่อย: สำหรับสร้างร้านอัตโนมัติและสลับหน้าเพิ่มสินค้า
  private handleAutoCreateShopAndRedirect() {
    this.shopService.autoCreateShop().subscribe({
      next: () => {
        // ⭐️ เปลี่ยนจุดนี้: ใช้ confirm() แทน alert() เพื่อให้ผู้ใช้เลือกได้
        const isConfirm = confirm('🎉 ระบบได้สร้างคลังสินค้าให้คุณเรียบร้อยแล้ว! แต่คุณยังไม่มีสินค้าสำหรับนำมาแลกเปลี่ยน คุณต้องการไปหน้าเพิ่มสินค้าชิ้นแรกของคุณตอนนี้เลยไหมครับ?');
        
        if (isConfirm) {
          this.router.navigate(['/seller-dashboard/products'], { queryParams: { returnUrl: this.router.url } });
        }
      },
      error: (err) => {
        this.toastr.error('ไม่สามารถสร้างคลังสินค้าอัตโนมัติได้ กรุณาลองใหม่อีกครั้ง', 'เกิดข้อผิดพลาด');
      }
    });
  }

  // 📦 3. ฟังก์ชันย่อย: สำหรับดึงสินค้าในคลัง (กรณีมีร้านอยู่แล้ว)
  private loadSellerProductsForExchange() {
    this.productService.getSellerProducts().subscribe({
      next: (res: any) => {
        const products = Array.isArray(res) ? res : (res.data || []);
        
        this.myProducts = products
          .filter((p: any) => p.status === 0 && p.quantity > 0)
          .map((p: any) => {
            const firstImg = p.imageUrl ? p.imageUrl.split(',')[0] : null;
            p.firstImage = ImageHelper.getPrimaryImageUrl(firstImg);
            return p;
          });

        if (this.myProducts.length === 0) {
          // ⭐️ เปลี่ยนจุดนี้: ใช้ confirm() แทน alert() เพื่อไม่ให้บังคับย้ายหน้า
          const isConfirm = confirm('คุณยังไม่มีสิ่งของในคลังสินค้า หรือสินค้าชิ้นเดิมถูกขายไปหมดแล้ว คุณต้องการไปหน้าเพิ่มสินค้าเพื่อนำมาเสนอแลกเปลี่ยนตอนนี้เลยไหมครับ?');
          
          if (isConfirm) {
            this.router.navigate(['/seller-dashboard/products'], { queryParams: { returnUrl: this.router.url } }); 
          }
        } else {
          this.showExchangeModal = true; 
        }
      },
      error: (err) => {
        console.error('ไม่สามารถโหลดสินค้าในคลังได้:', err);
      }
    });
  }

  closeExchangeModal() {
    this.showExchangeModal = false;
    this.selectedOfferedProductId = null;
    this.exchangeMessage = '';
  }

  submitExchangeRequest() {
    if (!this.selectedOfferedProductId || !this.product?.id) {
      alert('กรุณาเลือกสิ่งของที่คุณต้องการนำไปแลก');
      return;
    }

    this.isSubmittingExchange = true;
    
    const payload = {
      ownerProductId: this.product.id,
      offeredProductId: this.selectedOfferedProductId,
      message: this.exchangeMessage
    };

    this.exchangeService.createExchangeRequest(payload).subscribe({
      next: () => {
        this.isSubmittingExchange = false;
        this.closeExchangeModal();
        alert('🎉 ส่งข้อเสนอแลกเปลี่ยนสำเร็จแล้ว! สามารถดูสถานะได้ที่เมนู "ข้อเสนอแลกเปลี่ยน"');
      },
      error: (err) => {
        this.isSubmittingExchange = false;
        alert('เกิดข้อผิดพลาด: ' + (err.error?.message || 'ไม่สามารถส่งข้อเสนอได้'));
      }
    });
  }
}