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
        
        // จัดการแปลงที่อยู่รูปภาพ
        if (this.request) {
          this.ownerMainImg = ImageHelper.getPrimaryImageUrl(this.request.ownerProduct?.imageUrl?.split(',')[0]);
          this.offeredMainImg = ImageHelper.getPrimaryImageUrl(this.request.offeredProduct?.imageUrl?.split(',')[0]);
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

  // ฟังก์ชันให้ลูกค้ากดยกเลิกข้อเสนอตัวเอง (ทำได้เฉพาะตอนสถานะเป็น Pending)
  cancelRequest() {
    if (confirm('คุณแน่ใจหรือไม่ว่าต้องการ "ยกเลิก" ข้อเสนอแลกเปลี่ยนนี้?')) {
      this.exchangeService.cancelExchangeRequest(this.requestId).subscribe({
        next: () => {
          this.toastr.success('ยกเลิกข้อเสนอสำเร็จแล้ว', 'สำเร็จ');
          this.router.navigate(['/exchange/customer']);
        },
        error: (err) => {
          this.toastr.error(err.error?.message || 'ไม่สามารถยกเลิกคำขอได้', 'เกิดข้อผิดพลาด');
        }
      });
    }
  }
}