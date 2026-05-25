import { Component, OnInit, inject } from '@angular/core';
import { DatePipe, DecimalPipe, NgClass } from '@angular/common';
import { OrderService } from '../../../../core/services/order.service'; // ปรับ Path ให้ตรงกับโปรเจกต์
import { OrderDetailComponent } from '../order-detail/order-detail.component';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [DatePipe, DecimalPipe, NgClass, OrderDetailComponent],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss',
})
export class OrderListComponent implements OnInit {
  private orderService = inject(OrderService);
  
  orders: any[] = [];
  selectedOrderId: number | null = null; // เก็บ ID ที่กำลังเลือกดูรายละเอียด

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    // สมมติ shopId = 1
    this.orderService.getOrdersForShop(1).subscribe({
      next: (data) => this.orders = data,
      error: (err) => console.error(err)
    });
  }

  viewDetail(orderId: number) {
    this.selectedOrderId = orderId;
  }

  clearSelection() {
    this.selectedOrderId = null;
    this.loadOrders(); // รีเฟรชรายการเผื่อมีการอัปเดต
  }
}