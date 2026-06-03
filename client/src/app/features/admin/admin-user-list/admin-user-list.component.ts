import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { AdminService } from '../../../core/services/admin.service';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-admin-user-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-user-list.component.html'
})
export class AdminUserListComponent implements OnInit {
  private adminService = inject(AdminService);
  private toastr = inject(ToastrService);

  // ⭐️ 1. เพิ่มตัวแปรสำหรับระบบค้นหา
  allUsers: any[] = []; // เก็บข้อมูลต้นฉบับทั้งหมด
  filteredUsers: any[] = []; // เก็บข้อมูลที่ถูกกรองแล้ว (เอาไปแสดงในตาราง)
  
  searchTerm: string = '';
  statusFilter: string = 'All'; // 'All', 'Active', 'Suspended'

  isLoading = true;
  isToggling: { [key: string]: boolean } = {}; 

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;
    this.adminService.getUsers().subscribe({
      next: (res) => {
        // ⭐️ 2. เก็บข้อมูลลงทั้ง 2 ตัวแปร
        this.allUsers = res;
        this.filteredUsers = [...this.allUsers]; 
        this.isLoading = false;
      },
      error: (err) => {
        console.error('โหลดข้อมูลผู้ใช้ไม่สำเร็จ', err);
        this.toastr.error('โหลดข้อมูลผู้ใช้ไม่สำเร็จ', 'ข้อผิดพลาด');
        this.isLoading = false;
      }
    });
  }

  // ⭐️ 3. ฟังก์ชันประมวลผลการค้นหาและการกรอง
  applyFilters() {
    let temp = this.allUsers;

    // กรองข้อความค้นหา (Search)
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      temp = temp.filter(u => 
        u.fullName.toLowerCase().includes(term) || 
        u.email.toLowerCase().includes(term)
      );
    }

    // กรองสถานะ (Filter)
    if (this.statusFilter !== 'All') {
      temp = temp.filter(u => u.status === this.statusFilter);
    }

    this.filteredUsers = temp;
  }

  // รับค่าเวลาพิมพ์ช่องค้นหา
  onSearch(event: any) {
    this.searchTerm = event.target.value;
    this.applyFilters();
  }

  // รับค่าเวลาเลือก Dropdown สถานะ
  onFilterChange(event: any) {
    this.statusFilter = event.target.value;
    this.applyFilters();
  }

  toggleStatus(user: any) {
    const action = user.status === 'Active' ? 'ระงับการใช้งาน' : 'ปลดระงับ (เลิกแบน)';
    if (!confirm(`คุณแน่ใจหรือไม่ว่าต้องการ ${action} ผู้ใช้นี้ (${user.email})?`)) {
      return;
    }

    this.isToggling[user.id] = true;

    this.adminService.toggleUserStatus(user.id).subscribe({
      next: (res: any) => {
        this.toastr.success(res.message || `เปลี่ยนสถานะผู้ใช้สำเร็จ`, 'สำเร็จ');
        
        user.status = user.status === 'Active' ? 'Suspended' : 'Active'; 
        
        // ⭐️ 4. สั่งให้รันฟังก์ชันกรองใหม่ เผื่อแอดมินกำลังเลือกดูเฉพาะคนโดนแบนอยู่
        this.applyFilters(); 

        this.isToggling[user.id] = false;
      },
      error: (err) => {
        console.error('ไม่สามารถเปลี่ยนสถานะได้', err);
        this.toastr.error('เกิดข้อผิดพลาดในการเปลี่ยนสถานะ', 'ข้อผิดพลาด');
        this.isToggling[user.id] = false;
      }
    });
  }
}