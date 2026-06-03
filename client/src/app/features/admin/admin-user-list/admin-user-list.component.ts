import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-user-list.component.html'
})
export class AdminUserListComponent implements OnInit {
  private adminService = inject(AdminService);
  private toastr = inject(ToastrService);

  users: any[] = [];
  isLoading = true;
  isToggling: { [key: string]: boolean } = {}; // เอาไว้ทำ loading ตอนกดปุ่มแบนทีละคน

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;
    this.adminService.getUsers().subscribe({
      next: (res) => {
        this.users = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('โหลดข้อมูลผู้ใช้ไม่สำเร็จ', err);
        this.toastr.error('โหลดข้อมูลผู้ใช้ไม่สำเร็จ', 'ข้อผิดพลาด');
        this.isLoading = false;
      }
    });
  }

  toggleStatus(user: any) {
    const action = user.status === 0 ? 'ระงับการใช้งาน' : 'ปลดระงับ (เลิกแบน)';
    if (!confirm(`คุณแน่ใจหรือไม่ว่าต้องการ ${action} ผู้ใช้นี้ (${user.email})?`)) {
      return;
    }

    this.isToggling[user.id] = true;

    this.adminService.toggleUserStatus(user.id).subscribe({
      next: (res: any) => {
        this.toastr.success(res.message || `เปลี่ยนสถานะผู้ใช้สำเร็จ`, 'สำเร็จ');
        
        // อัปเดตสถานะในตารางทันทีโดยไม่ต้องรีเฟรชหน้า
        user.status = user.status === 0 ? 1 : 0; 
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