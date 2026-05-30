import { Component, OnInit, inject } from '@angular/core';
import { DatePipe, DecimalPipe, NgClass, CommonModule } from '@angular/common';
import { switchMap, catchError, of } from 'rxjs'; 

import { OrderService } from '../../../../core/services/order.service'; 
import { AccountService } from '../../../../core/services/account.service'; 
import { ShopService } from '../../../../core/services/shop.service';       
import { OrderDetailComponent } from '../order-detail/order-detail.component';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, DatePipe, DecimalPipe, NgClass, OrderDetailComponent],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss',
})
export class OrderListComponent implements OnInit {
  private orderService = inject(OrderService);
  private accountService = inject(AccountService); 
  private shopService = inject(ShopService);       
  
  orders: any[] = [];
  selectedOrderId: number | null = null; 
  isLoading = true;

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.isLoading = true;

    // เช็คว่ามีคนล็อกอินไหม
    const currentUser = this.accountService.currentUser();
    
    if (!currentUser) {
      console.error('ไม่พบข้อมูลผู้ใช้งาน กรุณาล็อกอินใหม่');
      this.isLoading = false;
      return;
    }

    // ⭐️ ใช้ getMyShop() แทน แล้วให้ switchMap โยน ID ไปดึง Order ต่อ
    this.shopService.getMyShop().pipe(
      
      switchMap((shop: any) => {
        if (!shop || !shop.id) {
          throw new Error('ไม่พบข้อมูลร้านค้าของคุณ');
        }
        return this.orderService.getOrdersForShop(shop.id);
      }),
      
      catchError((err) => {
        console.error('เกิดข้อผิดพลาดในการดึงข้อมูล:', err);
        return of([]); 
      })

    ).subscribe({
      next: (data) => {
        this.orders = data;
        this.isLoading = false; 
      }
    });
  }

  viewDetail(orderId: number) {
    this.selectedOrderId = orderId;
  }

  clearSelection() {
    this.selectedOrderId = null;
    this.loadOrders(); 
  }
}