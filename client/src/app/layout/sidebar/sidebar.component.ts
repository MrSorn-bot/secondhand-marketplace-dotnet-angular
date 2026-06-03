import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AccountService } from '../../core/services/account.service';
// ⭐️ 1. นำเข้า ShopService
import { ShopService } from '../../core/services/shop.service';
import { ImageHelper } from '../../shared/helper/image.helper';
// ⭐️ 2. นำเข้า ImageHelper

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent implements OnInit {
  public accountService = inject(AccountService);
  public shopService = inject(ShopService); // ⭐️ Inject Service
  private router = inject(Router);

  ngOnInit() {
    // ⭐️ โหลดข้อมูลร้านค้าเพื่อเอาโลโก้และชื่อร้านมาโชว์
    if (this.accountService.isSeller()) {
      this.shopService.getMyShop().subscribe({
        error: () => {} // ดักไว้เผื่อคนยังไม่ได้เปิดร้าน
      });
    }
  }

  // ⭐️ ฟังก์ชันแปลง URL รูปภาพ
  getImageUrl(url: string | null | undefined): string {
    return ImageHelper.getPrimaryImageUrl(url);
  }

  onLogout() {
    this.accountService.logout().subscribe({
      next: () => {
        this.router.navigateByUrl('/'); 
      }
    });
  }
}