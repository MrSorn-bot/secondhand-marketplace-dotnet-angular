import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AccountService } from '../services/account.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const accountService = inject(AccountService);
  const router = inject(Router);
  const toastr = inject(ToastrService);

  // ใช้ computed signal ที่คุณเขียนไว้
  if (accountService.isAdmin()) {
    return true;
  }

  toastr.error('คุณไม่มีสิทธิ์เข้าถึงหน้านี้ (เฉพาะแอดมิน)', 'ปฏิเสธการเข้าถึง');
  router.navigateByUrl('/');
  return false;
};