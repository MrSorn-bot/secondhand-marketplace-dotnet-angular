import { Component, inject, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../../../core/services/order.service';

@Component({
  selector: 'app-scan-shipment',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './scan-shipment.component.html'
})
export class ScanShipmentComponent implements AfterViewInit {
  private orderService = inject(OrderService);
  
  trackingNumber: string = '';
  isLoading: boolean = false;
  
  // เก็บผลลัพธ์การสแกนล่าสุดมาแสดงบนหน้าจอ
  scanResult: { success: boolean, message: string, orderData?: any } | null = null;
  
  // ใช้เพื่อบังคับให้เคอร์เซอร์กลับมาอยู่ที่ช่อง Input เสมอ
  @ViewChild('scannerInput') scannerInput!: ElementRef;

  ngAfterViewInit() {
    // โหลดหน้าเว็บปุ๊บ ให้เคอร์เซอร์ไปกระพริบรอที่ช่อง Input ทันที
    setTimeout(() => this.scannerInput.nativeElement.focus(), 100);
  }

  onScan() {
    if (!this.trackingNumber.trim()) return;
    
    const currentTracking = this.trackingNumber.trim();
    this.isLoading = true;
    
    // เคลียร์ช่อง Input ทันที เพื่อให้ปืนยิงกล่องต่อไปได้เลยโดยไม่ต้องรอ
    this.trackingNumber = ''; 
    
    this.orderService.scanQRAndUpdateShipment(currentTracking).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.scanResult = {
          success: true,
          message: `อัปเดตสถานะพัสดุรหัส ${currentTracking} เป็น "จัดส่งแล้ว" สำเร็จ!`,
          orderData: res
        };
        this.keepFocus();
      },
      error: (err) => {
        this.isLoading = false;
        // กรณีออเดอร์โดนส่งไปแล้ว หรือพิมพ์เลขผิด
        this.scanResult = {
          success: false,
          message: `แจ้งเตือน: ${err.error?.message || err.error || 'ไม่พบพัสดุนี้ในระบบ หรือสถานะไม่ถูกต้อง'}`
        };
        this.keepFocus();
      }
    });
  }

  // ฟังก์ชันดึงเคอร์เซอร์กลับมาที่ช่อง Input
  keepFocus() {
    setTimeout(() => this.scannerInput.nativeElement.focus(), 10);
  }
}