import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { User, Address, RegisterData } from '../../shared/models/user';
import { map, switchMap, tap } from 'rxjs'; 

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

  hasSidebarAccess = computed(() => {
    const roles = this.currentUser()?.roles;
    if (!roles) return false; 
  
    const roleArray = Array.isArray(roles) ? roles : [roles];
    return roleArray.includes('Admin') || roleArray.includes('Seller');
  });

  isSeller = computed(() => {
    const roles = this.currentUser()?.roles;
    if (!roles) return false;
    
    const roleArray = Array.isArray(roles) ? roles : [roles];
    return roleArray.includes('Seller');
  });

  login(values: any) {
    let params = new HttpParams().append('useCookies', true);
    
    return this.http.post(this.baseUrl + 'login', values, { params: params }).pipe(
      switchMap(() => this.getUserInfo()) 
    );
  }
// ในไฟล์ account.service.ts
  updateProfile(values: any) {
    return this.http.put(this.baseUrl + 'account/profile', values).pipe(
      tap(() => {
        // อัปเดต state ในหน้าเว็บทันที
        this.currentUser.update((user) => {
          if (user) {
            user.fullName = values.fullName;
            user.phoneNumber = values.phoneNumber;
          }
          return user;
        });
      })
    );
  }
  register(values: RegisterData) { 
    return this.http.post(this.baseUrl + 'account/register', values, { 
      responseType: 'text' 
    });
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
        this.currentUser.set(null); 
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