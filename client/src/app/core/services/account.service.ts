import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { User, Address, RegisterData } from '../../shared/models/user'; // อย่าลืม import RegisterData
import { map, tap } from 'rxjs';
//import { SignalrService } from './signalr.service';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  baseUrl = environment.baseUrl;
  private http = inject(HttpClient);
  // private signalrService = inject(SignalrService);
  
  currentUser = signal<User | null>(null);
  
  isAdmin = computed(() => {
    const roles = this.currentUser()?.roles;
    return Array.isArray(roles) ? roles.includes('Admin') : roles === 'Admin';
  });

  login(values: any) {
    let params = new HttpParams().append('useCookies', true);
    
    return this.http.post<User>(this.baseUrl + 'login', values, { params }).pipe(
      tap((user) => {
        if (user) {
          this.currentUser.set(user); // ⭐️ แก้ไข: เก็บข้อมูล User ลง Signal ทันทีที่ Login ผ่าน
          // this.signalrService.createHubConnection();
        }
      })
    );
  }

  register(values: RegisterData) { // ⭐️ แก้ไข: เปลี่ยน any เป็น RegisterData
    
    return this.http.post<User>(this.baseUrl + 'account/register', values);
  }

  getUserInfo() {
    return this.http.get<User>(this.baseUrl + 'account/user-info').pipe(
      map((user) => {
        this.currentUser.set(user);
        return user;
      })
    );
  }

  logout() {
    return this.http.post(this.baseUrl + 'account/logout', {}).pipe(
      tap(() => {
        // this.signalrService.stopHubConnection();
        this.currentUser.set(null); // ⭐️ แก้ไข: ต้องล้างค่า User เมื่อกดออกจากระบบ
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