import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../../core/services/admin.service';

// ⭐️ 1. สร้าง Interface เพื่อความปลอดภัยของข้อมูล (Type Safe)
export interface DashboardStats {
  totalSalesVolume: number;
  totalRefunds: number;
  totalOrders: number;
  newShops: number;
  newUsers: number;
  successfulExchanges: number;
  totalExchanges: number;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './admin-dashboard.component.html'
})
export class AdminDashboardComponent implements OnInit {
  private adminService = inject(AdminService);
  
  // ใช้ Interface แทน any
  stats: DashboardStats | null = null;
  isLoading = true;

  startDate: string = '';
  endDate: string = '';
  currentPrintDate: Date = new Date(); // สำหรับแสดงวัน-เวลาที่สั่งพิมพ์ใน PDF

  ngOnInit(): void {
    this.initDefaultDates();
    this.loadStats();
  }

  initDefaultDates() {
    const today = new Date();
    const lastMonth = new Date();
    lastMonth.setDate(today.getDate() - 30);

    this.endDate = today.toISOString().split('T')[0];
    this.startDate = lastMonth.toISOString().split('T')[0];
  }

  loadStats() {
    // ⭐️ 2. ป้องกันผู้ใช้เลือกวันที่ Start มากกว่า End
    if (this.startDate > this.endDate) {
      alert('วันที่เริ่มต้นต้องไม่มากกว่าวันที่สิ้นสุด');
      return;
    }

    this.isLoading = true;
    this.adminService.getDashboardStats(this.startDate, this.endDate).subscribe({
      next: (res: DashboardStats) => {
        this.stats = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('ไม่สามารถโหลดข้อมูลสถิติได้', err);
        this.isLoading = false;
      }
    });
  }

  printDashboard() {
    this.currentPrintDate = new Date(); // อัปเดตเวลาก่อนปริ้น
    window.print(); // เมื่อหน้าต่างเด้งขึ้นมา สามารถเลือก "Save as PDF" ได้เลย
  }
}