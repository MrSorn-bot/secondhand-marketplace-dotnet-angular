import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ExchangeService } from '../../../../core/services/exchange.service';
import { ImageHelper } from '../../../../shared/helper/image.helper';

@Component({
  selector: 'app-customer-exchange-detail',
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
      error: (err) => {
        this.toastr.error('ไม่สามารถโหลดรายละเอียดข้อเสนอได้', 'ข้อผิดพลาด');
        this.router.navigate(['/exchange/customer']);
      }
    });
  }

  goToChat() {
    const partnerId = this.request.ownerId; 
    const partnerName = this.request.ownerShopName || 'ร้านค้าคู่กรณี'; 
    const productId = this.request.ownerProductId;
    const productName = this.request.ownerProductName;
    const productImage = this.request.ownerProductImage ? this.request.ownerProductImage.split(',')[0] : '';

    if (!partnerId) {
      this.toastr.error('ไม่พบรหัสเจ้าของร้าน กรุณาลองใหม่อีกครั้ง', 'ข้อผิดพลาด');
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

  // ⭐️ ฟังก์ชันอัปเดตสถานะแบบครอบจักรวาล
  updateStatus(newStatus: number, confirmMsg: string) {
    if (confirm(confirmMsg)) {
      // 💡 ข้อแนะนำ: ตรวจสอบให้แน่ใจว่าใน ExchangeService มีฟังก์ชันอัปเดตสถานะ
      // เช่น updateExchangeStatus(id, status) ที่เรียก API PUT
      this.exchangeService.updateExchangeStatus(this.requestId, newStatus).subscribe({
        next: () => {
          this.toastr.success('อัปเดตสถานะการแลกเปลี่ยนสำเร็จ', 'สำเร็จ');
          this.loadDetail(); // โหลดหน้าจอใหม่เพื่อดึง Badge สถานะล่าสุด
        },
        error: (err) => {
          this.toastr.error(err.error?.message || 'เกิดข้อผิดพลาดในการอัปเดตสถานะ', 'ข้อผิดพลาด');
        }
      });
    }
  }
}