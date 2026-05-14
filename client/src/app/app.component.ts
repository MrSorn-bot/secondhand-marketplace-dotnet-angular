import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router'; // ⭐️ 1. นำเข้า Router ต่อท้าย RouterOutlet
import { HeaderComponent } from './layout/header/header.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { AccountService } from './core/services/account.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SidebarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit { 
  public accountService = inject(AccountService); 
  public router = inject(Router); // ⭐️ 2. เพิ่มตัวแปร router เข้ามาตรงนี้ (ต้องเป็น public นะครับ)

  title = 'client';

  ngOnInit(): void {
    this.loadCurrentUser();
  }

  private loadCurrentUser() {
    this.accountService.getUserInfo().subscribe({
      next: (user) => console.log('โหลดข้อมูลผู้ใช้สำเร็จ:', user),
      error: () => console.log('ยังไม่ได้เข้าสู่ระบบ หรือ Cookie หมดอายุ')
    });
  }
}