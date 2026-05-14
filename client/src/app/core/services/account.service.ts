import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { User, Address, RegisterData } from '../../shared/models/user';
import { map, switchMap, tap } from 'rxjs'; // ⭐️ 1. อย่าลืมนำเข้า switchMap

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  baseUrl = environment.baseUrl;
  private http = inject(HttpClient);
  
  currentUser = signal<User | null>(null);
  
  isAdmin = computed(() => {
    const roles = this.currentUser()?.roles;
    return Array.isArray(roles) ? roles.includes('Admin') : roles === 'Admin';
  });

  // ⭐️ เพิ่ม hasSidebarAccess กลับเข้ามาตรงนี้ครับ!
  hasSidebarAccess = computed(() => {
    const roles = this.currentUser()?.roles;
    if (!roles) return false; 
  
    const roleArray = Array.isArray(roles) ? roles : [roles];
    return roleArray.includes('Admin') || roleArray.includes('Seller');
  });

  // ⭐️ เพิ่มตัวแปรเช็คว่าเป็นผู้ขายหรือไม่
  isSeller = computed(() => {
    const roles = this.currentUser()?.roles;
    if (!roles) return false;
    
    const roleArray = Array.isArray(roles) ? roles : [roles];
    return roleArray.includes('Seller');
  });
  login(values: any) {
    let params = new HttpParams().append('useCookies', true);
    
    // ⭐️ 2. แก้ไข Login: พอ Login ผ่าน (ได้ Cookie) ให้สลับไปเรียก getUserInfo ต่อทันทีด้วย switchMap
    return this.http.post(this.baseUrl + 'login', values, { params: params, 
      withCredentials: true }).pipe(
      switchMap(() => this.getUserInfo()) 
    );
  }

  register(values: RegisterData) { 
 
    return this.http.post(this.baseUrl + 'account/register', values, { 
      withCredentials: true,
      responseType: 'text' 
    });
  }
  getUserInfo() {
    // ⭐️ 3. เพิ่ม { withCredentials: true } เพื่อบังคับให้ Angular แนบ Cookie กลับไปที่ .NET 
    return this.http.get<User>(this.baseUrl + 'account/user-info', { withCredentials: true }).pipe(
      map((user) => {
        this.currentUser.set(user); // เก็บข้อมูล User (ที่มีชื่อ) ลง Signal ตรงนี้
        return user;
      })
    );
  }

  logout() {
    // ⭐️ 4. เพิ่ม { withCredentials: true } เพื่อให้ .NET ลบ Cookie ทิ้งได้สำเร็จ
    return this.http.post(this.baseUrl + 'account/logout', {}, { withCredentials: true }).pipe(
      tap(() => {
        this.currentUser.set(null); // ล้างค่า User บนหน้าเว็บ
      })
    );
  }

  updateAddress(address: Address) {
    return this.http.post(this.baseUrl + 'account/address', address).pipe(
      tap(() => {
        this.currentUser.update((user) => {
          if (user) user.address = address;
          return user;
        });
      })
    );
  }

  getAuthState() {
    return this.http.get<{ isAuthenticated: boolean }>(this.baseUrl + 'account/auth-status');
  }
}