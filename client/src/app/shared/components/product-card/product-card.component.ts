import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../shared/models/Product';
import { ImageHelper } from '../../helper/image.helper';
import { RouterModule } from '@angular/router';
// ⭐️ 1. Import ตัว Helper เข้ามา
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;

  // ⭐️ 2. โค้ดเหลือสั้นนิดเดียว! แค่เรียกใช้ฟังก์ชันจาก ImageHelper
  getPrimaryImageUrl(imageUrl: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(imageUrl);
  }
}