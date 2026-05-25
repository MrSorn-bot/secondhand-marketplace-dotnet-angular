import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../../core/services/order.service';
import { OrderDetailComponent } from '../order-detail/order-detail.component';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, OrderDetailComponent], // ⭐️ ดึงหน้า Detail มาใช้งาน
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss',
})
export class OrderListComponent implements OnInit {
  private orderService = inject(OrderService);
  
  orders: any[] = [];
  isLoading = true;
  selectedOrderId: number | null = null; // เก็บ ID ออเดอร์ที่ถูกคลิกเพื่อเปิดหน้า Detail

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.isLoading = true;
    this.orderService.getOrdersForUser().subscribe({
      next: (data) => {
        this.orders = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('โหลดประวัติคำสั่งซื้อไม่สำเร็จ', err);
        this.isLoading = false;
      }
    });
  }

  // กดปุ่มเพื่อดูรายละเอียด
  viewDetails(orderId: number) {
    this.selectedOrderId = orderId;
  }

  // กดปุ่มย้อนกลับจากหน้า Detail
  closeDetails() {
    this.selectedOrderId = null;
    this.loadOrders(); // รีเฟรชข้อมูลใหม่ เผื่อมีการกดยกเลิกออเดอร์ไป
  }
}