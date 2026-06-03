import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AccountService } from '../services/account.service';

export const authGuard: CanActivateFn = (route, state) => {
  const accountService = inject(AccountService);
  const router = inject(Router);
  const toastr = inject(ToastrService);

  // ดึงค่าจาก Signal ตรงๆ ได้เลย
  if (accountService.currentUser()) {
    return true;
  }

  toastr.warning('กรุณาล็อกอินก่อนเข้าใช้งาน', 'แจ้งเตือน');
  // แอบแนบ URL ที่พยายามจะเข้า ไว้ใน query string เพื่อให้กลับมาหน้าเดิมหลังล็อกอินเสร็จได้
  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};