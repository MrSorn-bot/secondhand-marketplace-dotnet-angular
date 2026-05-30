import { Component, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { DatePipe, DecimalPipe, NgClass } from '@angular/common';
import { OrderService } from '../../../../core/services/order.service'; // ตรวจสอบการอ้างอิง Path ให้ตรงกับ Service ของคุณ
import { ImageHelper } from '../../../../shared/helper/image.helper';
@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [DatePipe, DecimalPipe, NgClass],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.scss',
})
export class OrderDetailComponent implements OnInit {
  @Input({ required: true }) orderId!: number; // รับค่า ID คำสั่งซื้อส่งมาจากหน้าคำสั่งซื้อหลัก
  @Output() backToList = new EventEmitter<void>(); // ส่งสัญญาณกลับไปยังหน้าหลักเพื่อปิดหน้าต่างนี้

  private orderService = inject(OrderService);
  order: any = null;
isProductModalOpen = false;
  selectedProductItem: any = null;
  ngOnInit() {
    this.loadOrderDetail();
  }

  loadOrderDetail() {
    this.orderService.getOrderById(this.orderId).subscribe({
      next: (data) => this.order = data,
      error: (err) => console.error('โหลดข้อมูลรายละเอียดออเดอร์ไม่สำเร็จ', err)
    });
  }

  // ⭐️ ฟังก์ชันกดยืนยันคำสั่งซื้อเพื่อออกเลขพัสดุ
  confirmOrder() {
    if (!this.orderId) return;
    
    this.orderService.confirmOrder(this.orderId).subscribe({
      next: (updatedOrder) => {
        this.order = updatedOrder; // อัปเดตข้อมูล Order บนหน้าจอทันที (เลข Tracking จะโผล่มา)
        alert('🎉 ยืนยันคำสั่งซื้อและออกเลขพัสดุสำเร็จแล้วครับ!');
      },
      error: (err) => {
        console.error(err);
        alert('เกิดข้อผิดพลาด: ' + (err.error?.message || err.error || 'ไม่สามารถยืนยันคำสั่งซื้อได้'));
      }
    });
  }
getImageUrl(imageUrl: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(imageUrl);
  }
  downloadLabel() {
    if (!this.orderId) return;
    this.orderService.getShippingLabel(this.orderId).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ShippingLabel_${this.orderId}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url); // เคลียร์หน่วยความจำเบราว์เซอร์
      },
      error: () => alert('ไม่สามารถดาวน์โหลดใบปะหน้าพัสดุได้')
    });
  }
  openProductModal(item: any) {
    this.selectedProductItem = item;
    this.isProductModalOpen = true;
    document.body.style.overflow = 'hidden'; // ล็อกพื้นหลังไม่ให้เลื่อน
  }

  closeProductModal() {
    this.isProductModalOpen = false;
    this.selectedProductItem = null;
    document.body.style.overflow = 'auto'; // คืนค่าพื้นหลัง
  }
}