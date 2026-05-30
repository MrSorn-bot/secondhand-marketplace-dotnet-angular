import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router'; 
import { ExchangeService } from '../../../core/services/exchange.service';
import { ImageHelper } from '../../../shared/helper/image.helper';

@Component({
  selector: 'app-exchange-list',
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
  
  // ⭐️ เพิ่มตัวแปรสำหรับจัดการ Tab (ค่าเริ่มต้นคือดูฝั่ง 'received' = ถูกขอ)
  activeTab: 'received' | 'sent' = 'received'; 

  ngOnInit(): void {
    // โหลดครั้งแรกตอนเข้าหน้ามา
    this.loadRequests();
  }

  // ⭐️ ฟังก์ชันเวลากดสลับ Tab
  setTab(tab: 'received' | 'sent') {
    this.activeTab = tab;
    this.loadRequests(); // โหลดข้อมูลใหม่ตาม Tab ที่เลือก
  }

  loadRequests() {
    this.isLoading = true;
    this.exchangeRequests = []; // เคลียร์ของเก่าออกก่อน

    // ⭐️ เลือกยิง API ให้ตรงกับ Tab ที่กำลังดู
    const requestObservable = this.activeTab === 'received' 
      ? this.exchangeService.getReceivedExchangeRequests() 
      : this.exchangeService.getSentExchangeRequests();

    requestObservable.subscribe({
      next: (res: any) => {
        const data = Array.isArray(res) ? res : (res.data || []);
        this.exchangeRequests = data.map((req: any) => {
          req.ownerProductImg = ImageHelper.getPrimaryImageUrl(req.ownerProductImage?.split(',')[0]);
          req.offeredProductImg = ImageHelper.getPrimaryImageUrl(req.offeredProductImage?.split(',')[0]);
          return req;
        });
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('โหลดข้อมูลไม่สำเร็จ:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  viewDetail(id: number) {
    // ⭐️ กดปุ่มแล้วให้เด้งไปหน้ารายละเอียดที่ถูกต้องตามสถานะ Tab
    if (this.activeTab === 'received') {
      this.router.navigate(['/seller-dashboard/exchange/detail', id]); // หรือเปลี่ยนเป็น '/exchange/seller/detail' ตาม Route ที่ใช้จริงครับ
    } else {
      this.router.navigate(['/exchange/customer/detail', id]);
    }
  }

  getStatusClass(status: string | number): string {
    const s = status?.toString().toLowerCase();
    if (s === 'pending' || s === '0') return 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse';
    if (s === 'approved' || s === '1') return 'bg-green-50 text-green-700 border-green-200';
    if (s === 'rejected' || s === '2') return 'bg-red-50 text-red-700 border-red-200';
    if (s === 'completed' || s === '4') return 'bg-blue-50 text-blue-700 border-blue-200';
    if (s === 'failed' || s === '5') return 'bg-gray-50 text-gray-700 border-gray-300';
    return 'bg-gray-50 text-gray-600 border-gray-200'; 
  }

  getStatusText(status: string | number): string {
    const s = status?.toString().toLowerCase();
    const isReceived = this.activeTab === 'received'; // เช็คว่าอยู่หน้าไหน

    // ⭐️ ปรับข้อความให้เข้ากับมุมมองของแต่ละฝั่ง
    if (s === 'pending' || s === '0') return isReceived ? '🔔 รอคุณพิจารณา' : '⏳ รอร้านตอบรับ';
    if (s === 'approved' || s === '1') return '🤝 ตกลงแลกแล้ว';
    if (s === 'rejected' || s === '2') return isReceived ? '❌ คุณปฏิเสธแล้ว' : '❌ ร้านปฏิเสธข้อเสนอ';
    if (s === 'completed' || s === '4') return '🎉 แลกสำเร็จ';
    if (s === 'failed' || s === '5') return '💔 ดีลล่มหน้างาน';
    return isReceived ? '📁 ลูกค้ายกเลิกคำขอ' : '📁 ยกเลิกแล้ว'; 
  }
}