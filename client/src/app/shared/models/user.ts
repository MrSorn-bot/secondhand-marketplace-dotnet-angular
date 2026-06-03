// src/app/shared/models/user.ts

// 1. Interface สำหรับข้อมูล User ที่ดึงมาจาก API (อิงตาม AppUser)
export interface User {
  id: string; 
  email: string;
  fullName: string;
  phoneNumber: string; 
  status: boolean;
  createdAt: string | Date; 
  profilePictureUrl?: string | null; 
  addresses?: Address[]; 
  address?: Address | null; 
  roles: string | string[];
}

// 2. Interface สำหรับที่อยู่ (อิงตาม AddressDto)
export interface Address {
  id?: number;
  receiverName?: string;
  phoneNumber: string;
  addressLine: string;
  subDistrict: string;
  district: string;
  province: string;
  postalCode: string;
  isDefault: boolean;
}

// 3. Interface สำหรับส่งข้อมูลตอนสมัครสมาชิก (อิงตาม RegisterDto)
export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
  phoneNumber: string;
}