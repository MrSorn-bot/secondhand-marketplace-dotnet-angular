import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router'; 
import { FormsModule } from '@angular/forms'; 
import { ToastrService } from 'ngx-toastr'; 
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
  imports: [CommonModule, RouterModule, FormsModule, ProductCardComponent] 
})
export class ShopProfileComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private reviewService = inject(ReviewService);
  private shopService = inject(ShopService);
  private productService = inject(ProductService);
  public accountService = inject(AccountService); 
  private toastr = inject(ToastrService); 

  shopId!: number;
  shopInfo: any; 
  shopProducts: Product[] = []; 
  shopReviews: Review[] = []; 

  isShopModalOpen = false;
  isReviewModalOpen = false; 

  rating: number = 0;
  hoverRating: number = 0;
  reviewComment: string = '';
  isSubmittingReview = false;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.shopId = +id;
      this.loadShopData();
    }
  }

  loadShopData() {
    this.reviewService.getReviewsForShop(this.shopId).subscribe({
      next: (reviews) => {
        // เรียงให้รีวิวล่าสุดอยู่บนสุด
        this.shopReviews = reviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      },
      error: (err) => console.log(err)
    });

    this.shopService.getShopById(this.shopId).subscribe({
      next: (res) => this.shopInfo = res,
      error: (err) => console.log(err)
    });

    this.productService.getProducts(this.shopId).subscribe({
      next: (res) => this.shopProducts = res.data, 
      error: (err) => console.log(err)
    });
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
        
        // ⭐️ นำข้อมูล User ปัจจุบันมาแสดงผลทันที (ชื่อ + รูปโปรไฟล์)
        const currentUser = this.accountService.currentUser();
        if (currentUser) {
          
          // 1. จัดการชื่อคนรีวิว
          if (!newReview.reviewerName) {
            newReview.reviewerName = currentUser.fullName || currentUser.fullName || currentUser.email || 'ผู้ใช้งาน';
          }

          // 2. จัดการรูปโปรไฟล์ (เช็คให้ตรงกับชื่อตัวแปรใน User Model ของคุณศรราม)
          // เช่น ถ้าใน User Model ใช้ชื่อ profilePictureUrl ก็แก้เป็น currentUser.profilePictureUrl
          if (!newReview.reviewerAvatarUrl && currentUser.profilePictureUrl) {
            newReview.reviewerAvatarUrl = currentUser.profilePictureUrl;
          }

        }

        // ดันรีวิวใหม่ขึ้นไปอยู่บนสุดของรายการ
        this.shopReviews.unshift(newReview);
        
        // เคลียร์ค่าในฟอร์ม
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