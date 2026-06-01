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
  isProcessing = false;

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
          this.ownerMainImg = ImageHelper.getPrimaryImageUrl(this.request.ownerProductImage?.split(',')[0]);
          this.offeredMainImg = ImageHelper.getPrimaryImageUrl(this.request.offeredProductImage?.split(',')[0]);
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

  // ⭐️ ฟังก์ชันทักแชทหาคนขอแลก
  goToChat() {
    // ฝั่งผู้ขาย คู่สนทนาคือ "คนยื่นข้อเสนอ (Requester)"
    const partnerId = this.request.requesterId; 
    const partnerName = this.request.requesterName || 'ลูกค้า'; 
    const productId = this.request.ownerProductId;
    const productName = this.request.ownerProductName;
    const productImage = this.request.ownerProductImage ? this.request.ownerProductImage.split(',')[0] : '';

    if (!partnerId) {
      this.toastr.error('ไม่พบรหัสลูกค้า กรุณาลองใหม่อีกครั้ง', 'ข้อผิดพลาด');
      return;
    }

    this.router.navigate(['/chat'], {
      queryParams: {
        partnerId: partnerId,
        partnerName: partnerName,
        productId: productId,
        productName: productName,
        productImage: productImage,
        exchangeId: this.request.id
      }
    });
  }

  // ⭐️ ฟังก์ชันเดียวจัดการได้ทุกสถานะ (รับค่า 1=อนุมัติ, 2=ปฏิเสธ, 4=สำเร็จ, 5=ล้มดีล)
  updateStatus(newStatus: number, confirmMsg: string) {
    if (confirm(confirmMsg)) {
      this.isProcessing = true;
      this.exchangeService.updateExchangeStatus(this.requestId, newStatus).subscribe({
        next: () => {
          this.toastr.success('อัปเดตสถานะสำเร็จ', 'ดำเนินการเรียบร้อย');
          this.isProcessing = false;
          this.loadDetail(); // รีโหลดหน้าเพื่ออัปเดต UI ทันที
        },
        error: (err) => {
          this.isProcessing = false;
          this.toastr.error(err.error?.message || 'เกิดข้อผิดพลาดในการอัปเดตสถานะ', 'ข้อผิดพลาด');
        }
      });
    }
  }
}