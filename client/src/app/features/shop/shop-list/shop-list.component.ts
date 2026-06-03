import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms'; // ⭐️ 1. Import FormsModule สำคัญมาก!
import { ShopService } from '../../../core/services/shop.service';
import { Shop } from '../../../shared/models/shop';
import { ImageHelper } from '../../../shared/helper/image.helper';

@Component({
  selector: 'app-shop-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule], // ⭐️ 2. ใส่ FormsModule ตรงนี้
  templateUrl: './shop-list.component.html',
  styleUrls: ['./shop-list.component.scss'] 
})
export class ShopListComponent implements OnInit {
  private shopService = inject(ShopService);
  
  shops: Shop[] = [];
  isLoading = true;

  // ⭐️ 3. ตัวแปรเก็บคำค้นหา
  searchTerm: string = '';

  ngOnInit(): void {
    this.loadShops();
  }

  loadShops(): void {
    this.shopService.getShops().subscribe({
      next: (res) => {
        this.shops = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('โหลดข้อมูลร้านค้าไม่สำเร็จ:', err);
        this.isLoading = false;
      }
    });
  }

  // ⭐️ 4. ฟังก์ชันกรองข้อมูลแบบ Real-time
  get filteredShops(): Shop[] {
    // ถ้าช่องค้นหาว่าง ให้โชว์ร้านทั้งหมด
    if (!this.searchTerm.trim()) {
      return this.shops;
    }

    const term = this.searchTerm.toLowerCase().trim();

    // กรองหาจาก "ชื่อร้าน" หรือ "จังหวัด"
    return this.shops.filter(shop => 
      shop.shopName.toLowerCase().includes(term) || 
      (shop.shopAddress?.province?.toLowerCase().includes(term) ?? false)
    );
  }

  getImageUrl(url: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(url);
  }
}