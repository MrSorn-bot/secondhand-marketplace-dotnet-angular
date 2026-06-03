import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AccountService } from '../../../core/services/account.service';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import Swal from 'sweetalert2'; 
import { environment } from '../../../../environments/environment'; // ⭐️ 1. Import environment เข้ามา (เช็ค Path ให้ตรงกับไฟล์ของคุณ)

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],  
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient); 

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  onSubmit() {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email!; 

      this.accountService.login(this.loginForm.value).subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            title: 'เข้าสู่ระบบสำเร็จ!',
            timer: 1500,
            showConfirmButton: false
          }).then(() => {
            const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
            this.router.navigateByUrl(returnUrl);
          });
        },
      error: (err: HttpErrorResponse) => {
          
          if (err.status === 401) {
            
            // ⭐️ ไม่ต้องยิงไปเช็คแล้ว เด้งข้อความเหมารวมไปเลย
            Swal.fire({
              icon: 'error',
              title: 'เข้าสู่ระบบไม่สำเร็จ',
              text: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
              confirmButtonColor: '#3b82f6'
            });

          } else {
            
            // Error อื่นๆ (เช่น เซิร์ฟเวอร์ดับ)
            Swal.fire({
              icon: 'error',
              title: 'เกิดข้อผิดพลาด',
              text: 'ไม่สามารถเชื่อมต่อกับระบบได้ กรุณาลองใหม่ภายหลัง',
            });
            
          }
        }
      });
    }
  }
}