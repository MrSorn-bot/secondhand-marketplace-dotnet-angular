import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { switchMap, catchError, of } from 'rxjs';
import { OrderService } from '../../../core/services/order.service';
import { ShopService } from '../../../core/services/shop.service';
import { AccountService } from '../../../core/services/account.service';


@Component({
  selector: 'app-seller-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe, DecimalPipe, RouterModule],
  templateUrl: './seller-dashboard.component.html',
  styleUrl: './seller-dashboard.component.scss'
})
export class SellerDashboardComponent implements OnInit {
  private orderService = inject(OrderService);
  private shopService = inject(ShopService);
  private accountService = inject(AccountService);

  isLoading = true;
  
  allOrders: any[] = []; 
  filteredOrders: any[] = []; 
  recentOrders: any[] = [];
  
  selectedTimeRange: string = 'month'; 
  
  // ⭐️ ตัวแปรสำหรับเก็บวันที่เลือกเอง
  customStartDate: string = '';
  customEndDate: string = '';

  topCustomers: any[] = [];
  completedPercent = 0;
  pendingPercent = 0;
  cancelledPercent = 0;

  totalRevenue = 0;
  totalOrdersCount = 0;
  pendingShipmentsCount = 0;
  completedOrdersCount = 0;
  cancelledOrdersCount = 0;

  shopName = '';
  currentDate = new Date(); 

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.isLoading = true;
    const currentUser = this.accountService.currentUser();
    if (!currentUser) return;

    this.shopService.getMyShop().pipe(
      switchMap((shop: any) => {
        if (!shop || !shop.id) throw new Error('ไม่พบร้านค้า');
        this.shopName = shop.shopName; 
        return this.orderService.getOrdersForShop(shop.id);
      }),
      catchError(err => {
        console.error('โหลดข้อมูล Dashboard ไม่สำเร็จ', err);
        return of([]);
      })
    ).subscribe({
      next: (data) => {
        this.allOrders = data;
        this.applyTimeFilter();
        this.isLoading = false;
      }
    });
  }

  // ==========================================
  // ⭐️ ฟังก์ชันกรองข้อมูลอัปเดตใหม่ รองรับการเลือกเอง
  // ==========================================
  applyTimeFilter() {
    const now = new Date();
    let startDate = new Date(0); 
    let endDate = new Date(); // กำหนดให้จุดสิ้นสุดคือวันนี้เวลาปัจจุบัน

    // ถ้าเลือก "กำหนดเอง" แต่ยังใส่วันที่ไม่ครบ 2 ช่อง ให้โชว์ข้อมูลทั้งหมดรอไปก่อน
    if (this.selectedTimeRange === 'custom' && (!this.customStartDate || !this.customEndDate)) {
      this.filteredOrders = [...this.allOrders];
      this.calculateStats();
      return;
    }

    if (this.selectedTimeRange === 'today') {
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    } 
    else if (this.selectedTimeRange === 'week') {
      const day = now.getDay();
      const diff = now.getDate() - day + (day === 0 ? -6 : 1); 
      startDate = new Date(now.getFullYear(), now.getMonth(), diff);
    } 
    else if (this.selectedTimeRange === 'month') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1); 
    } 
    else if (this.selectedTimeRange === 'year') {
      startDate = new Date(now.getFullYear(), 0, 1); 
    }
    else if (this.selectedTimeRange === 'custom') {
      startDate = new Date(this.customStartDate);
      startDate.setHours(0, 0, 0, 0); // เริ่มต้นเที่ยงคืนของวันแรก

      endDate = new Date(this.customEndDate);
      endDate.setHours(23, 59, 59, 999); // สิ้นสุดก่อนเที่ยงคืนของวันสุดท้าย
    }

    if (this.selectedTimeRange === 'all') {
      this.filteredOrders = [...this.allOrders];
    } else {
      this.filteredOrders = this.allOrders.filter(o => {
        const orderDate = new Date(o.createdAt);
        return orderDate >= startDate && orderDate <= endDate;
      });
    }

    this.calculateStats();
  }

  calculateStats() {
    this.totalRevenue = this.filteredOrders
      .filter(o => ['PaymentReceived', 'Processing', 'Shipped', 'Completed'].includes(o.status))
      .reduce((sum, o) => sum + o.totalAmount, 0);

    this.totalOrdersCount = this.filteredOrders.length;
    
    this.cancelledOrdersCount = this.filteredOrders.filter(o => ['Cancelled', 'Refunded'].includes(o.status)).length;
    this.pendingShipmentsCount = this.filteredOrders.filter(o => ['PaymentReceived', 'Processing'].includes(o.status)).length;
    this.completedOrdersCount = this.filteredOrders.filter(o => o.status === 'Completed').length;

    this.completedPercent = 0;
    this.pendingPercent = 0;
    this.cancelledPercent = 0;

    if (this.totalOrdersCount > 0) {
      this.completedPercent = Math.round((this.completedOrdersCount / this.totalOrdersCount) * 100);
      this.pendingPercent = Math.round((this.pendingShipmentsCount / this.totalOrdersCount) * 100);
      this.cancelledPercent = Math.round((this.cancelledOrdersCount / this.totalOrdersCount) * 100);
    }

    const customerMap = new Map<string, {name: string, totalSpent: number, orderCount: number}>();
    
    this.filteredOrders.forEach(o => {
      if (!['Cancelled', 'Refunded'].includes(o.status)) {
        const name = o.shippingAddress?.receiverName || 'ลูกค้าทั่วไป';
        if (!customerMap.has(name)) {
          customerMap.set(name, { name, totalSpent: 0, orderCount: 0 });
        }
        const data = customerMap.get(name)!;
        data.totalSpent += o.totalAmount;
        data.orderCount += 1;
      }
    });

    this.topCustomers = Array.from(customerMap.values())
      .sort((a, b) => b.totalSpent - a.totalSpent)
      .slice(0, 5); 

    this.recentOrders = [...this.filteredOrders]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10); 
  }

  // ⭐️ อัปเดตข้อความสำหรับโชว์ใน PDF กรณีที่เลือกกำหนดเอง
  getTimeRangeText(): string {
    switch (this.selectedTimeRange) {
      case 'today': return 'วันนี้';
      case 'week': return 'สัปดาห์นี้';
      case 'month': return 'เดือนนี้';
      case 'year': return 'ปีนี้';
      case 'custom': 
        if (this.customStartDate && this.customEndDate) {
          return `${this.formatDateForPrint(this.customStartDate)} ถึง ${this.formatDateForPrint(this.customEndDate)}`;
        }
        return 'กำหนดช่วงเวลาเอง';
      default: return 'ทั้งหมดตั้งแต่เปิดร้าน';
    }
  }

  // ตัวช่วยจัดรูปแบบวันที่สำหรับรายงาน
  private formatDateForPrint(dateStr: string): string {
    if(!dateStr) return '';
    const d = new Date(dateStr);
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth()+1).toString().padStart(2, '0')}/${d.getFullYear()}`;
  }

  printReport() {
    this.currentDate = new Date(); 
    window.print();
  }
}