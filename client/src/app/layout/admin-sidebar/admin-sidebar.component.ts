import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './admin-sidebar.component.html'
})
export class AdminSidebarComponent {
  // หน้า Sidebar แอดมินไม่ต้องดึง ShopService จึงเขียนโค้ดสั้นๆ แค่นี้ได้เลยครับ
}