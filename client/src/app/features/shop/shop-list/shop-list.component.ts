import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator'; // ⭐️ 1. Import Paginator
import { ShopService } from '../../../core/services/shop.service';
import { Shop } from '../../../shared/models/shop';
import { ImageHelper } from '../../../shared/helper/image.helper';

@Component({
  selector: 'app-shop-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, MatPaginatorModule], // ⭐️ 2. ใส่ MatPaginatorModule
  templateUrl: './shop-list.component.html',
  styleUrls: ['./shop-list.component.scss'] 
})
export class ShopListComponent implements OnInit {
  private shopService = inject(ShopService);
  
  shops: Shop[] = [];
  isLoading = true;

  // ⭐️ 3. ตัวแปรสำหรับการแบ่งหน้า (Pagination)
  pageSize = 10;
  pageIndex = 0;
  pageSizeOptions = [10, 20, 50];

  // ⭐️ 4. ปรับตัวแปรค้นหาให้รีเซ็ตหน้ากลับไปหน้าที่ 1 เสมอเมื่อพิมพ์หา
  private _searchTerm: string = '';
  get searchTerm(): string {
    return this._searchTerm;
  }
  set searchTerm(value: string) {
    this._searchTerm = value;
    this.pageIndex = 0; // กลับไปหน้าที่ 1 (index 0) อัตโนมัติเวลาค้นหา
  }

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

  // ⭐️ 5. ฟังก์ชันกรองข้อมูลทั้งหมด (เอาไว้ใช้นับจำนวน totalItems)
  get allFilteredShops(): Shop[] {
    if (!this.searchTerm.trim()) {
      return this.shops;
    }

    const term = this.searchTerm.toLowerCase().trim();
    return this.shops.filter(shop => 
      shop.shopName.toLowerCase().includes(term) || 
      (shop.shopAddress?.province?.toLowerCase().includes(term) ?? false)
    );
  }

  // ⭐️ 6. ฟังก์ชันหั่นข้อมูลมาแสดงเฉพาะหน้าที่เลือก
  get paginatedShops(): Shop[] {
    const startIndex = this.pageIndex * this.pageSize;
    return this.allFilteredShops.slice(startIndex, startIndex + this.pageSize);
  }

  // ⭐️ 7. ฟังก์ชันรับค่าเมื่อมีการเปลี่ยนหน้า
  handlePageEvent(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
  }

  getImageUrl(url: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(url);
  }
}