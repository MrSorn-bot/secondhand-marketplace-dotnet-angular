import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ⭐️ 1. Import FormsModule สำหรับ ngModel ใน Modal
import { OrderService } from '../../../../core/services/order.service';
import { ReviewService } from '../../../../core/services/review.service'; // ⭐️ 2. Import ReviewService
import { OrderDetailComponent } from '../order-detail/order-detail.component';

@Component({
  selector: 'app-order-list',
  standalone: true,
  // ⭐️ 3. เพิ่ม FormsModule เข้าไปใน imports array
  imports: [CommonModule, FormsModule, OrderDetailComponent], 
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss',
})
export class OrderListComponent implements OnInit {
  private orderService = inject(OrderService);
  private reviewService = inject(ReviewService); // ⭐️ 4. Inject ReviewService

  orders: any[] = [];
  isLoading = true;
  selectedOrderId: number | null = null; 

  // ==========================================
  // ⭐️ ตัวแปรสำหรับ Modal รีวิว
  // ==========================================
  isReviewModalOpen = false;
  selectedOrderForReview: any = null;
  
  reviewRating = 5; // เริ่มต้นให้ 5 ดาวเต็ม
  hoverRating = 0; // เอาไว้เช็คตอนเอาเมาส์ชี้ดาว
  reviewComment = '';
  reviewImage: File | null = null;
  reviewImagePreview: string | null = null;
  isSubmittingReview = false;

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

  viewDetails(orderId: number) {
    this.selectedOrderId = orderId;
  }

  closeDetails() {
    this.selectedOrderId = null;
    this.loadOrders(); 
  }

  // ==========================================
  // ⭐️ ฟังก์ชันการทำงานของระบบรีวิว
  // ==========================================

  // 1. เปิดหน้าต่าง Modal
  openReviewModal(order: any) {
    this.selectedOrderForReview = order;
    this.isReviewModalOpen = true;
    this.reviewRating = 5;
    this.reviewComment = '';
    this.reviewImage = null;
    this.reviewImagePreview = null;
    // ล็อกหน้าจอพื้นหลังไม่ให้เลื่อนได้ตอนเปิด Modal
    document.body.style.overflow = 'hidden'; 
  }

  // 2. ปิดหน้าต่าง Modal
  closeReviewModal() {
    this.isReviewModalOpen = false;
    this.selectedOrderForReview = null;
    // คืนค่าหน้าจอให้เลื่อนได้ปกติ
    document.body.style.overflow = 'auto'; 
  }

  // 3. เซ็ตค่าคะแนนดาว
  setRating(star: number) {
    this.reviewRating = star;
  }

  // 4. แสดงข้อความตามจำนวนดาวที่เลือก
  getRatingText(): string {
    const texts = ['', 'แย่มาก', 'พอใช้', 'ปานกลาง', 'ดี', 'ยอดเยี่ยม!'];
    return texts[this.hoverRating || this.reviewRating];
  }

  // 5. เลือกไฟล์รูปภาพจากเครื่อง
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.reviewImage = file;
      // แปลงไฟล์เป็น base64 เพื่อแสดงตัวอย่างรูป (Preview) ในหน้าเว็บ
      const reader = new FileReader();
      reader.onload = (e: any) => this.reviewImagePreview = e.target.result;
      reader.readAsDataURL(file);
    }
  }

  // 6. ลบรูปที่เลือกไว้ทิ้ง
  removeImage() {
    this.reviewImage = null;
    this.reviewImagePreview = null;
  }

  // 7. กดส่งข้อมูลรีวิวไปที่ Backend
  submitReview() {
    if (!this.selectedOrderForReview) return;
    this.isSubmittingReview = true;

    // ⭐️ 1. แก้ไขบรรทัดนี้: ดึง productId ให้ตรงกับโครงสร้างจริง
    const productId = this.selectedOrderForReview.orderItems?.[0]?.productId; 

    if (!productId) {
      alert('ไม่พบข้อมูลสินค้า ไม่สามารถรีวิวได้ครับ');
      this.isSubmittingReview = false;
      return;
    }
    

    this.reviewService.createReview(
      productId, 
      this.reviewRating, 
      this.reviewComment, 
      this.reviewImage || undefined
    ).subscribe({
      next: (res) => {
        console.log('✅ รีวิวสำเร็จ', res);
        alert('ส่งรีวิวเรียบร้อยแล้ว ขอบคุณสำหรับความคิดเห็นครับ!'); 
        this.isSubmittingReview = false;
        this.closeReviewModal();
      },
      error: (err) => {
        console.error('❌ เกิดข้อผิดพลาดในการรีวิว', err);
        alert('เกิดข้อผิดพลาดในการส่งรีวิว กรุณาลองใหม่อีกครั้ง');
        this.isSubmittingReview = false;
      }
    });
  }
}