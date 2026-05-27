import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ExchangeService } from '../../../../core/services/exchange.service';
import { ImageHelper } from '../../../../shared/helper/image.helper';

@Component({
  selector: 'app-seller-exchange-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './exchange-detail.component.html'
})
export class ExchangeDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private exchangeService = inject(ExchangeService);
  private toastr = inject(ToastrService);
  private cdr = inject(ChangeDetectorRef);

  requestId!: number;
  request: any = null;
  isLoading = true;

  ownerMainImg = '';
  offeredMainImg = '';
  isProcessing = false; // ตัวแปรบล็อกปุ่มขณะกดยิง API ป้องกันการเบิ้ลคลิก

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.requestId = +id;
      this.loadDetail();
    }
  }

  loadDetail() {
    this.exchangeService.getExchangeRequestDetail(this.requestId).subscribe({
      next: (res: any) => {
        this.request = res;
        if (this.request) {
          this.ownerMainImg = ImageHelper.getPrimaryImageUrl(this.request.ownerProduct?.imageUrl?.split(',')[0]);
          this.offeredMainImg = ImageHelper.getPrimaryImageUrl(this.request.offeredProduct?.imageUrl?.split(',')[0]);
        }
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.toastr.error('ไม่สามารถโหลดข้อมูลดีลได้', 'ผิดพลาด');
        this.router.navigate(['/exchange/seller']);
      }
    });
  }

  // ✅ ปุ่มยอมรับข้อเสนอแลกของ
  acceptOffer() {
    if (confirm('🎉 คุณตัดสินใจยอมรับข้อเสนอแลกเปลี่ยนนี้ใช่หรือไม่? หลังจากกดตกลง ระบบจะทำการแลกสินค้าทันที')) {
      this.isProcessing = true;
      this.exchangeService.approveExchangeRequest(this.requestId).subscribe({
        next: () => {
          this.toastr.success('ดีลจับคู่สำเร็จแล้ว! ระบบอัปเดตสถานะคลังสินค้าเรียบร้อย', 'ดีลสำเร็จ 🤝');
          this.isProcessing = false;
          this.router.navigate(['/exchange/seller']);
        },
        error: (err) => {
          this.isProcessing = false;
          this.toastr.error(err.error?.message || 'เกิดข้อผิดพลาดในการรับคำขอ', 'จับคู่ล้มเหลว');
        }
      });
    }
  }

  // ❌ ปุ่มปฏิเสธข้อเสนอแลกของ
  rejectOffer() {
    if (confirm('คุณต้องการ "ปฏิเสธ" ข้อเสนอแลกเปลี่ยนสิ่งของชิ้นนี้ใช่หรือไม่?')) {
      this.isProcessing = true;
      this.exchangeService.rejectExchangeRequest(this.requestId).subscribe({
        next: () => {
          this.toastr.warning('ปฏิเสธข้อเสนอแลกเปลี่ยนเรียบร้อยแล้ว', 'ส่งคำปฏิเสธ');
          this.isProcessing = false;
          this.router.navigate(['/exchange/seller']);
        },
        error: (err) => {
          this.isProcessing = false;
          this.toastr.error(err.error?.message || 'เกิดข้อผิดพลาด', 'ทำรายการไม่สำเร็จ');
        }
      });
    }
  }
}