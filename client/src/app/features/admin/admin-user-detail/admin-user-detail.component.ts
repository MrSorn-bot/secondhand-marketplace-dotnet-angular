import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AdminService } from '../../../core/services/admin.service';
import { ToastrService } from 'ngx-toastr';
import { ImageHelper } from '../../../shared/helper/image.helper';

@Component({
  selector: 'app-admin-user-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-user-detail.component.html'
})
export class AdminUserDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private adminService = inject(AdminService);
  private toastr = inject(ToastrService);

  user = signal<any>(null);
  isLoading = signal<boolean>(true);

  ngOnInit(): void {
    const userId = this.route.snapshot.paramMap.get('id');
    if (userId) {
      this.loadUserDetail(userId);
    }
  }

  loadUserDetail(id: string) {
    this.isLoading.set(true);
    this.adminService.getUserById(id).subscribe({
      next: (res) => {
        this.user.set(res);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.toastr.error('ไม่สามารถโหลดข้อมูลผู้ใช้ได้', 'ข้อผิดพลาด');
        this.isLoading.set(false);
      }
    });
  }

  getImageUrl(url: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(url);
  }
}