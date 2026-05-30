import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Review } from '../../../shared/models/Review';
import { Product } from '../../../shared/models/Product'; // ⭐️ Import Model Product
import { ReviewService } from '../../../core/services/review.service';
import { ShopService } from '../../../core/services/shop.service';
import { ProductService } from '../../../core/services/product.service';
import { ReviewListComponent } from '../../../shared/components/review-list/review-list.component';

// ⭐️ Import Component ของการ์ดสินค้า (เช็ค Path ให้ตรงกับโฟลเดอร์โปรเจกต์ของคุณศรรามด้วยนะครับ)
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component'; 

@Component({
  selector: 'app-shop-profile',
  standalone: true,
  templateUrl: './shop-profile.component.html',
  styleUrls: ['./shop-profile.component.scss'],
  // ⭐️ อย่าลืมใส่ ProductCardComponent ใน imports
  imports: [CommonModule, RouterModule, ReviewListComponent, ProductCardComponent] 
})
export class ShopProfileComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private reviewService = inject(ReviewService);
  private shopService = inject(ShopService);
  private productService = inject(ProductService);

  shopId!: number;
  shopInfo: any; 
  shopProducts: Product[] = []; // ⭐️ เปลี่ยนจาก any[] เป็น Product[]
  shopReviews: Review[] = []; 

  isShopModalOpen = false;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.shopId = +id;
      this.loadShopData();
    }
  }

  loadShopData() {
    this.reviewService.getReviewsForShop(this.shopId).subscribe({
      next: (reviews) => this.shopReviews = reviews,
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

  openShopModal() {
    this.isShopModalOpen = true;
    document.body.style.overflow = 'hidden'; 
  }

  closeShopModal() {
    this.isShopModalOpen = false;
    document.body.style.overflow = 'auto'; 
  }
}