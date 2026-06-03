import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AccountService } from '../services/account.service';

export const sellerGuard: CanActivateFn = (route, state) => {
  const accountService = inject(AccountService);
  const router = inject(Router);
  const toastr = inject(ToastrService);

  // อนุญาตให้ Seller หรือ Admin เข้าได้
  if (accountService.isSeller() || accountService.isAdmin()) {
    return true;
  }

  toastr.warning('คุณยังไม่ได้เปิดร้านค้า หรือไม่มีสิทธิ์เข้าถึงโซนนี้', 'แจ้งเตือน');
  // อาจจะเปลี่ยน path ให้เด้งไปหน้า "สมัครเปิดร้าน" แทนก็ได้นะครับ
  router.navigateByUrl('/'); 
  return false;
};