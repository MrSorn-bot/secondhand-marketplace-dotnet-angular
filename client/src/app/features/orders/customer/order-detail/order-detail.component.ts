import { Component, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../../core/services/order.service';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.scss',
})
export class OrderDetailComponent implements OnInit {
  @Input({ required: true }) orderId!: number; // รับค่า ID มาจากหน้า List
  @Output() backToList = new EventEmitter<void>(); // ส่งสัญญาณกลับไปเพื่อปิดหน้านี้

  private orderService = inject(OrderService);
  
  order: any = null;
  isRefunding = false;

  ngOnInit() {
    this.loadOrderDetail();
  }

  loadOrderDetail() {
    this.orderService.getOrderById(this.orderId).subscribe({
      next: (data) => this.order = data,
      error: (err) => console.error('โหลดข้อมูลรายละเอียดออเดอร์ไม่สำเร็จ', err)
    });
  }

  // ⭐️ ฟังก์ชันขอยกเลิกและคืนเงิน
  requestRefund() {
    if (confirm('⚠️ คุณแน่ใจหรือไม่ว่าต้องการยกเลิกคำสั่งซื้อและขอคืนเงิน?\nหากดำเนินการแล้วจะไม่สามารถย้อนกลับได้')) {
      this.isRefunding = true;
      this.orderService.refundOrder(this.orderId).subscribe({
        next: (updatedOrder) => {
          this.order = updatedOrder; // อัปเดตข้อมูลบนหน้าจอเป็น Cancelled
          this.isRefunding = false;
          alert('✅ ดำเนินการยกเลิกและคืนเงินสำเร็จเรียบร้อยแล้ว!\nระบบได้คืนสต๊อกสินค้าเข้าสู่ระบบแล้ว');
        },
        error: (err) => {
          this.isRefunding = false;
          alert('❌ เกิดข้อผิดพลาด: ' + (err.error?.message || err.error || 'ไม่สามารถทำรายการคืนเงินได้'));
        }
      });
    }
  }
}