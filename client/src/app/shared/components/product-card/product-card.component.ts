import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../shared/models/Product';
import { ImageHelper } from '../../helper/image.helper';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;

  // ⭐️ ดึงรูปภาพแรกสุดมาแสดงบนการ์ด
  getPrimaryImage(imageUrl?: string): string {
    const firstImg = imageUrl ? imageUrl.split(',')[0] : null;
    return ImageHelper.getPrimaryImageUrl(firstImg);
  }

  // ⭐️ คำนวณ % ส่วนลด ถ้ามีการตั้งราคาเดิม (มือหนึ่ง) ไว้
  getDiscountPercentage(): number {
    if (!this.product?.originalPrice || this.product.originalPrice <= this.product.price) return 0;
    const discount = this.product.originalPrice - this.product.price;
    return Math.round((discount / this.product.originalPrice) * 100);
  }
}