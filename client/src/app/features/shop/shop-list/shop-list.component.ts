import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ShopService } from '../../../core/services/shop.service';
import { Shop } from '../../../shared/models/shop';

@Component({
  selector: 'app-shop-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './shop-list.component.html',
  styleUrls: ['./shop-list.component.scss']
})
export class ShopListComponent implements OnInit {
  private shopService = inject(ShopService);
  
  shops: Shop[] = [];
  isLoading = true;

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
}