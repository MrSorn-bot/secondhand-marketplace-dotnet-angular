import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Address } from '../../shared/models/Address';

@Injectable({
  providedIn: 'root'
})
export class AddressService {
  private http = inject(HttpClient);
  baseUrl = environment.baseUrl;

  // 1. ดึงที่อยู่ทั้งหมดของ User ที่ล็อกอินอยู่
  getUserAddresses() {
    return this.http.get<Address[]>(this.baseUrl + 'addresses'); 
  }

  // 2. สร้างที่อยู่ใหม่
createOrUpdateAddress(address: Partial<Address>) {
    // ถ้า address มี id มากกว่า 0 แปลว่า "มีของเดิมอยู่แล้ว" -> ให้ยิง PUT เพื่ออัปเดต
    if (address.id && address.id > 0) {
      return this.http.put<Address>(this.baseUrl + 'addresses/' + address.id, address);
    } 
    // ถ้าไม่มี id หรือ id เป็น 0 แปลว่า "สร้างใหม่" -> ให้ยิง POST
    return this.http.post<Address>(this.baseUrl + 'addresses', address);
  }
}