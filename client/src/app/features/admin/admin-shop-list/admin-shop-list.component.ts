import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminService } from '../../../core/services/admin.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-shop-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-shop-list.component.html'
})
export class AdminShopListComponent implements OnInit {
  private adminService = inject(AdminService);
  
  // ⭐️ 1. เพิ่มตัวแปรสำหรับระบบค้นหา
  allShops: any[] = []; // ข้อมูลดิบทั้งหมด
  filteredShops: any[] = []; // ข้อมูลที่ผ่านการกรองแล้ว (โชว์บนจอ)
  
  searchTerm: string = '';
  statusFilter: string = 'All'; // 'All', 'Active', 'Suspended'

  isLoading = true;

  ngOnInit() {
    this.loadShops();
  }

  loadShops() {
    this.isLoading = true;
    this.adminService.getShops().subscribe({
      next: (data) => {
        // ⭐️ 2. เก็บข้อมูลลงทั้ง 2 ตัวแปร
        this.allShops = data;
        this.filteredShops = [...this.allShops];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('โหลดข้อมูลร้านค้าพลาด:', err);
        this.isLoading = false;
      }
    });
  }

  // ⭐️ 3. ฟังก์ชันกรองข้อมูล
  applyFilters() {
    let temp = this.allShops;

    // กรองข้อความค้นหา (Search) - ค้นหาจากชื่อร้าน หรือ ID เจ้าของร้าน
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      temp = temp.filter(s => 
        s.shopName.toLowerCase().includes(term) || 
        s.userId.toLowerCase().includes(term)
      );
    }

    // กรองสถานะ (Filter)
    if (this.statusFilter !== 'All') {
      temp = temp.filter(s => s.status === this.statusFilter);
    }

    this.filteredShops = temp;
  }

  // รับค่าเมื่อพิมพ์ค้นหา
  onSearch(event: any) {
    this.searchTerm = event.target.value;
    this.applyFilters();
  }

  // รับค่าเมื่อเลือก Dropdown
  onFilterChange(event: any) {
    this.statusFilter = event.target.value;
    this.applyFilters();
  }

  toggleShopStatus(shop: any) {
    const isSuspended = shop.status === 'Suspended';
    const actionText = isSuspended ? 'ปลดแบน' : 'ระงับการใช้งาน';
    const confirmColor = isSuspended ? '#10b981' : '#ef4444'; 

    Swal.fire({
      title: `ยืนยันการ${actionText}?`,
      text: `คุณต้องการ${actionText}ร้าน "${shop.shopName}" ใช่หรือไม่?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: confirmColor,
      cancelButtonColor: '#6b7280',
      confirmButtonText: `ใช่, ${actionText}เลย!`,
      cancelButtonText: 'ยกเลิก'
    }).then((result) => {
      if (result.isConfirmed) {
        
        this.adminService.toggleShopStatus(shop.id).subscribe({
          next: (res: any) => {
            Swal.fire({
              icon: 'success',
              title: 'สำเร็จ!',
              text: res.message,
              timer: 1500,
              showConfirmButton: false
            });
            
            // ⭐️ 4. อัปเดตข้อมูลบนหน้าจอแบบ Real-time โดยไม่ต้องยิง API ซ้ำ
            shop.status = isSuspended ? 'Active' : 'Suspended';
            this.applyFilters(); 
          },
          error: (err) => {
            Swal.fire('เกิดข้อผิดพลาด', 'ไม่สามารถเปลี่ยนสถานะร้านค้าได้', 'error');
            console.error(err);
          }
        });

      }
    });
  }
}