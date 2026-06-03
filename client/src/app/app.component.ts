import { Component, inject, OnInit, signal } from '@angular/core'; // ⭐️ 1. เพิ่ม signal
import { RouterOutlet, Router, NavigationEnd } from '@angular/router'; // ⭐️ 2. เพิ่ม NavigationEnd
import { HeaderComponent } from './layout/header/header.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { AdminSidebarComponent } from './layout/admin-sidebar/admin-sidebar.component'; 
import { AccountService } from './core/services/account.service';
import { filter } from 'rxjs'; // ⭐️ 3. เพิ่ม filter

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SidebarComponent, AdminSidebarComponent], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit { 
  public accountService = inject(AccountService); 
  public router = inject(Router);

  title = 'client';

  // ⭐️ 4. สร้าง Signal สำหรับเก็บ URL ปัจจุบันแบบ Real-time
  public currentUrl = signal<string>('');

  ngOnInit(): void {
    this.loadCurrentUser();

    // ⭐️ 5. ดักจับการเปลี่ยนหน้าเว็บ เมื่อเปลี่ยนหน้าเสร็จให้อัปเดตค่า Signal
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentUrl.set(event.urlAfterRedirects);
    });

    // เซ็ตค่าเริ่มต้นกันเหนียว
    this.currentUrl.set(this.router.url);
  }

  private loadCurrentUser() {
    this.accountService.getUserInfo().subscribe({
      next: (user) => console.log('โหลดข้อมูลผู้ใช้สำเร็จ:', user),
      error: () => console.log('ยังไม่ได้เข้าสู่ระบบ หรือ Cookie หมดอายุ')
    });
  }
}