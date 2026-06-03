import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { AccountService } from '../../../core/services/account.service';
import { ExchangeService } from '../../../core/services/exchange.service';
import { ShopService } from '../../../core/services/shop.service';
import { Product } from '../../../shared/models/Product';
import { ImageHelper } from '../../../shared/helper/image.helper';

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
  public accountService = inject(AccountService); 
  private exchangeService = inject(ExchangeService); 
  private shopService = inject(ShopService);

  product?: Product;
  isLoading = true;

  images: string[] = [];
  mainImage: string = ''; 

  showExchangeModal = false;
  myProducts: any[] = [];
  selectedOfferedProductId: number | null = null;
  exchangeMessage: string = '';
  isSubmittingExchange = false;
  isMyProduct = false;

  // ⭐️ 1. เพิ่มตัวแปรเก็บข้อมูลร้านค้า
  shopInfo: any;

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
    this.isLoading = true;

    this.productService.getProduct(id).subscribe({
      next: (res) => {
        try {
          this.product = res;
          console.log('ข้อมูลที่ API ส่งมา:', this.product);  
          this.setupGallery(this.product?.imageUrl); 

          // ⭐️ 2. ดึงข้อมูลร้านค้าเพิ่มเติมเพื่อเอาที่อยู่แบบละเอียดและโลโก้
       if (this.product?.shopId) {
          this.shopService.getShopById(this.product.shopId).subscribe({
            next: (shop) => {
              this.shopInfo = shop;
              this.cdr.detectChanges();
            },
            error: (err) => console.warn('ไม่สามารถโหลดข้อมูลร้านค้าได้:', err)
          });
        }

        // ⭐️ แก้ไข: ปิดโหลดดิ้งทันทีเมื่อโหลดสินค้าเสร็จ
        this.isLoading = false;
          
          const user = this.accountService.currentUser();
          this.isMyProduct = false; 
          
          if (user && this.accountService.isSeller()) {
            this.shopService.getMyShop().subscribe({
              next: (shop: any) => {
                if (shop && shop.shopName && this.product?.shopName === shop.shopName) {
                  this.isMyProduct = true;
                }
                
                this.isLoading = false;
                this.cdr.detectChanges();
              },
              error: () => {
                this.isMyProduct = false;
                this.isLoading = false;
                this.cdr.detectChanges();
              }
            });
          } else {
            this.isLoading = false;  
            this.cdr.detectChanges();
          }
        
        } catch (e) {
          console.error('เกิดข้อผิดพลาดตอนจัดการรูปภาพ:', e);
          this.isLoading = false;
          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        console.error('ยิง API ไม่สำเร็จ:', err);
        this.isLoading = false; 
        this.cdr.detectChanges();
      }
    });
  }
// ฟังก์ชันคำนวณ % ราคาที่เพิ่มขึ้น (กรณีขายแพงกว่าของเดิม)
  getMarkupPercentage(): number {
    if (!this.product?.originalPrice || this.product.price <= this.product.originalPrice) return 0;
    const markup = this.product.price - this.product.originalPrice;
    return Math.round((markup / this.product.originalPrice) * 100);
  }
  // ⭐️ 3. ฟังก์ชันดึงรูปโลโก้ร้าน
  getImageUrl(url: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(url);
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

  private handleAutoCreateShopAndRedirect() {
    this.shopService.autoCreateShop().subscribe({
      next: () => {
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
      this.toastr.warning('กรุณาเลือกสิ่งของที่คุณต้องการนำไปแลก', 'แจ้งเตือน');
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
        this.toastr.success('ส่งข้อเสนอสำเร็จ! สามารถดูสถานะได้ที่เมนู "ข้อเสนอแลกเปลี่ยน"', '🎉 ยื่นข้อเสนอสำเร็จ');
      },
      error: (err) => {
        this.isSubmittingExchange = false;
        this.toastr.error(err.error?.message || 'ไม่สามารถส่งข้อเสนอได้', '⚠️ เกิดข้อผิดพลาด');
      }
    });
    
  }
  
  openChat() {
    if (!this.accountService.currentUser()) {
      this.router.navigate(['/account/login'], { 
        queryParams: { returnUrl: this.router.url } 
      });
      return;  
    }

    if (this.product) {
      this.router.navigate(['/chat'], {
        queryParams: {
          partnerId: this.product.sellerId, 
          partnerName: this.product.shopName, 
          productId: this.product.id,
          productName: this.product.name,   
          productImage: this.mainImage
        }
      });
    }
  }
}