import { Injectable, inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private toastr = inject(ToastrService);

  // ==========================================
  // 1. กลุ่ม Toastr (แจ้งเตือนมุมจอ เนียนๆ)
  // ==========================================
  success(message: string, title: string = 'สำเร็จ') {
    this.toastr.success(message, title);
  }

  error(message: string, title: string = 'เกิดข้อผิดพลาด') {
    this.toastr.error(message, title);
  }

  info(message: string, title: string = 'ข้อมูล') {
    this.toastr.info(message, title);
  }

  warning(message: string, title: string = 'แจ้งเตือน') {
    this.toastr.warning(message, title);
  }

  // ==========================================
  // 2. กลุ่ม SweetAlert2 (ป๊อปอัปกลางจอ)
  // ==========================================
  
  // ฟังก์ชันถามยืนยันแบบมีปุ่ม ใช่/ยกเลิก (รีเทิร์นกลับไปเป็น true/false)
  async confirm(title: string, text: string, confirmText: string = 'ใช่, ตกลง', isDanger: boolean = true): Promise<boolean> {
    const result = await Swal.fire({
      title: title,
      text: text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: isDanger ? '#ef4444' : '#3b82f6', // ถ้าเป็นเรื่องอันตราย (เช่น ลบ) ให้ปุ่มสีแดง ถ้าทั่วไปปุ่มสีฟ้า
      cancelButtonColor: '#9ca3af',
      confirmButtonText: confirmText,
      cancelButtonText: 'ยกเลิก',
      reverseButtons: true
    });

    return result.isConfirmed; // จะส่งค่า true กลับไปถ้าลูกค้ากดปุ่มยืนยัน
  }
}