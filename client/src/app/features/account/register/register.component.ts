import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AccountService } from '../../../core/services/account.service';
import { RegisterData } from '../../../shared/models/user';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink], 
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private router = inject(Router);

  registerForm = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]], 
    phoneNumber: ['', [Validators.required]]
  });

  onSubmit() {
    if (this.registerForm.valid) {
      const values = this.registerForm.value as RegisterData;

      this.accountService.register(values).subscribe({
        next: (response) => {
          console.log('สมัครสมาชิกผ่านแล้ว:', response);
          alert('สมัครสมาชิกสำเร็จ! กรุณาล็อกอิน');  
          this.router.navigateByUrl('/account/login');  
        },
        error: (err) => {
          console.error('เกิดข้อผิดพลาด:', err);
          alert('ไม่สามารถสมัครสมาชิกได้ โปรดตรวจสอบข้อมูลอีกครั้ง');
        }
      });
    }
  }
}