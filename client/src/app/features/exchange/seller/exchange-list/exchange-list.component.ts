import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ExchangeService } from '../../../../core/services/exchange.service';
import { ImageHelper } from '../../../../shared/helper/image.helper';

@Component({
  selector: 'app-seller-exchange-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './exchange-list.component.html'
})
export class ExchangeListComponent implements OnInit {
  private exchangeService = inject(ExchangeService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);

  exchangeRequests: any[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadReceivedRequests();
  }

  loadReceivedRequests() {
    this.exchangeService.getReceivedExchangeRequests().subscribe({
      next: (res: any) => {
        const data = Array.isArray(res) ? res : (res.data || []);
     this.exchangeRequests = data.map((req: any) => {
          // ⭐️ ดึงจากฟิลด์แบนราบที่แมปมาจาก C#
          req.ownerProductImg = ImageHelper.getPrimaryImageUrl(req.ownerProductImage?.split(',')[0]);
          req.offeredProductImg = ImageHelper.getPrimaryImageUrl(req.offeredProductImage?.split(',')[0]);
          return req;
        });
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('โหลดข้อเสนอที่ได้รับไม่สำเร็จ:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  viewDetail(id: number) {
    this.router.navigate(['/exchange/seller/detail', id]);
  }

  getStatusClass(status: string | number): string {
    const s = status?.toString().toLowerCase();
    if (s === 'pending' || s === '0') return 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse';
    if (s === 'approved' || s === '1') return 'bg-green-50 text-green-700 border-green-200';
    if (s === 'rejected' || s === '2') return 'bg-red-50 text-red-700 border-red-200';
    return 'bg-gray-50 text-gray-600 border-gray-200';
  }

  getStatusText(status: string | number): string {
    const s = status?.toString().toLowerCase();
    if (s === 'pending' || s === '0') return '🔔 ข้อเสนอใหม่ รอพิจารณา';
    if (s === 'approved' || s === '1') return '✅ ดีลสำเร็จ ดีลแล้ว';
    if (s === 'rejected' || s === '2') return '❌ ปฏิเสธแล้ว';
    return '📁 ลูกค้ายกเลิกคำขอ';
  }
}