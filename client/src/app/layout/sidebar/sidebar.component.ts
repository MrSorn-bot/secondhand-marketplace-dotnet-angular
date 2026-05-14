import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AccountService } from '../../core/services/account.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive], // ⭐️ อย่าลืม import RouterLink ถ้าเมนูมีการลิงก์
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent {
  private accountService = inject(AccountService);
  private router = inject(Router);

  // ⭐️ เพิ่มฟังก์ชัน onLogout() ตรงนี้ครับ!
  onLogout() {
    this.accountService.logout().subscribe({
      next: () => {
        // เมื่อออกจากระบบสำเร็จ ให้พาเด้งกลับไปหน้าแรก (โหมดลูกค้า)
        this.router.navigateByUrl('/'); 
      }
    });
  }
}