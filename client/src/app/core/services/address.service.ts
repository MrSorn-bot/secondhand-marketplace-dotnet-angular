import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Address } from '../../shared/models/Address';

// ⭐️ 1. Import Observable และ map เข้ามา
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// ⭐️ 2. เพิ่ม Interface โครงสร้างของข้อมูลที่อยู่ไทย
export interface ThaiAddress {
  province: string;
  district: string;    // อำเภอ/เขต
  subDistrict: string; // ตำบล/แขวง
  zipcode: string;     // รหัสไปรษณีย์
}

@Injectable({
  providedIn: 'root'
})
export class AddressService {
  private http = inject(HttpClient);
  baseUrl = environment.baseUrl;

  // ==========================================
  // 📍 ส่วนที่ 1: จัดการที่อยู่ของ User (ของเดิม)
  // ==========================================

  // 1. ดึงที่อยู่ทั้งหมดของ User ที่ล็อกอินอยู่
  getUserAddresses() {
    return this.http.get<Address[]>(this.baseUrl + 'addresses'); 
  }

  // 2. สร้างที่อยู่ใหม่ หรือ อัปเดต
  createOrUpdateAddress(address: Partial<Address>) {
    if (address.id && address.id > 0) {
      return this.http.put<Address>(this.baseUrl + 'addresses/' + address.id, address);
    } 
    return this.http.post<Address>(this.baseUrl + 'addresses', address);
  }

  // ==========================================
  // 🇹🇭 ส่วนที่ 2: ดึงข้อมูลที่อยู่ประเทศไทย (เพิ่มใหม่)
  // ==========================================

  // 3. ดึงรายชื่อ จังหวัด อำเภอ ตำบล จากไฟล์ JSON 
  // ในฝั่ง Angular (address.service.ts)

getThaiAddresses(): Observable<ThaiAddress[]> {
  // ดึงจาก API ของเราโดยตรง! โค้ดเหลือแค่นี้เลยครับ
  return this.http.get<ThaiAddress[]>(this.baseUrl + 'locations/thai-addresses');

  }
}