import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router'; 
import { FormsModule } from '@angular/forms'; 
import { ToastrService } from 'ngx-toastr'; 
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator'; // ⭐️ Import Paginator
import { Review } from '../../../shared/models/Review';
import { Product } from '../../../shared/models/Product'; 
import { ReviewService } from '../../../core/services/review.service';
import { ShopService } from '../../../core/services/shop.service';
import { ProductService } from '../../../core/services/product.service';
import { AccountService } from '../../../core/services/account.service'; 
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component'; 
import { ImageHelper } from '../../../shared/helper/image.helper';

@Component({
  selector: 'app-shop-profile',
  standalone: true,
  templateUrl: './shop-profile.component.html',
  styleUrls: ['./shop-profile.component.scss'],
  imports: [CommonModule, RouterModule, FormsModule, ProductCardComponent, MatPaginatorModule] // ⭐️ ใส่ MatPaginatorModule
})
export class ShopProfileComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private reviewService = inject(ReviewService);
  private shopService = inject(ShopService);
  private productService = inject(ProductService);
  public accountService = inject(AccountService); 
  private toastr = inject(ToastrService); 
  private cdr = inject(ChangeDetectorRef); // ⭐️ เพิ่ม ChangeDetectorRef ไว้สั่งอัปเดตหน้าจอ

  shopId!: number;
  shopInfo: any; 
  shopProducts: Product[] = []; 
  shopReviews: Review[] = []; 

  isLoading = true; // ⭐️ ตัวแปรโหลดดิ้งกันบั๊กจอขาว
  isShopModalOpen = false;
  isReviewModalOpen = false; 

  rating: number = 0;
  hoverRating: number = 0;
  reviewComment: string = '';
  isSubmittingReview = false;

  // ⭐️ ตัวแปรสำหรับ Pagination สินค้าของร้าน
  totalItems = 0;
  pageSizeOptions = [12, 24, 48];
  shopParams = {
    pageIndex: 1,
    pageSize: 12,
    shopId: 0
  };

  ngOnInit(): void {
    // ⭐️ ใช้ subscribe แก้บั๊กค้างตอนมาจากหน้า Product Detail
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id && id !== 'undefined') {
        this.shopId = +id;
        this.shopParams.shopId = this.shopId;
        this.loadShopData();
      } else {
        this.isLoading = false;
      }
    });
  }

  loadShopData() {
    this.isLoading = true;

    // 1. ดึงข้อมูลร้านค้า
    this.shopService.getShopById(this.shopId).subscribe({
      next: (res) => {
        this.shopInfo = res;
        this.isLoading = false; // ปิดโหลดดิ้งเมื่อข้อมูลร้านมา
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("โหลดข้อมูลร้านพลาด:", err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });

    // 2. ดึงรีวิวร้านค้า
    this.reviewService.getReviewsForShop(this.shopId).subscribe({
      next: (reviews) => {
        this.shopReviews = reviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err)
    });

    // 3. ดึงสินค้าแบบแบ่งหน้า
    this.loadProducts();
  }

  // ⭐️ ฟังก์ชันดึงสินค้าแบบ Pagination
  loadProducts() {
    this.productService.getProducts(this.shopParams).subscribe({
      next: (res: any) => {
        this.shopProducts = res.data;
        this.totalItems = res.count;
        this.shopParams.pageIndex = res.pageIndex;
        this.shopParams.pageSize = res.pageSize;
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err)
    });
  }

  // ⭐️ ฟังก์ชันรับค่าเมื่อเปลี่ยนหน้า
  handlePageEvent(event: PageEvent) {
    this.shopParams.pageIndex = event.pageIndex + 1; 
    this.shopParams.pageSize = event.pageSize;
    this.loadProducts(); // โหลดข้อมูลหน้าถัดไป
  }

  get previewReviews(): Review[] {
    return this.shopReviews.slice(0, 2);
  }

  get averageRating(): number {
    if (this.shopReviews.length === 0) return 0;
    const sum = this.shopReviews.reduce((acc, curr) => acc + curr.rating, 0);
    return sum / this.shopReviews.length;
  }

  getImageUrl(url: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(url);
  }

  openShopModal() {
    this.isShopModalOpen = true;
    document.body.style.overflow = 'hidden'; 
  }

  closeShopModal() {
    this.isShopModalOpen = false;
    document.body.style.overflow = 'auto'; 
  }

  openReviewModal() {
    this.isReviewModalOpen = true;
    document.body.style.overflow = 'hidden'; 
  }

  closeReviewModal() {
    this.isReviewModalOpen = false;
    document.body.style.overflow = 'auto'; 
  }

  setRating(star: number) {
    this.rating = star;
  }

  submitReview(event: Event) {
    event.preventDefault(); 

    if (this.rating === 0) {
      this.toastr.warning('กรุณาให้คะแนนดาวก่อนส่งรีวิวครับ', 'แจ้งเตือน');
      return;
    }

    this.isSubmittingReview = true;
    
    const reviewData = {
      shopId: this.shopId,
      productId: null, 
      rating: this.rating,
      comment: this.reviewComment
    };

    this.reviewService.addReview(reviewData).subscribe({
      next: (newReview: Review) => {
        this.toastr.success('ขอบคุณสำหรับคำติชมครับ!', 'ส่งรีวิวสำเร็จ');
        
        const currentUser = this.accountService.currentUser();
        if (currentUser) {
          if (!newReview.reviewerName) {
            newReview.reviewerName = currentUser.fullName || currentUser.email || 'ผู้ใช้งาน';
          }
          if (!newReview.reviewerAvatarUrl && currentUser.profilePictureUrl) {
            newReview.reviewerAvatarUrl = currentUser.profilePictureUrl || '';
          }
        }

        this.shopReviews.unshift(newReview);
        this.rating = 0;
        this.reviewComment = '';
        this.isSubmittingReview = false;
      },
      error: (err) => {
        this.toastr.error(err.error?.message || 'ไม่สามารถส่งรีวิวได้ในขณะนี้', 'เกิดข้อผิดพลาด');
        this.isSubmittingReview = false;
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/account/login'], { queryParams: { returnUrl: this.router.url } });
  }
}