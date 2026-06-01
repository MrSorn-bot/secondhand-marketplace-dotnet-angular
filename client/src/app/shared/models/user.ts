// src/app/shared/models/user.ts

// 1. Interface สำหรับข้อมูล User ที่ดึงมาจาก API (อิงตาม AppUser)
export interface User {
  id: string; // มาจาก IdentityUser พื้นฐาน
  email: string;
  fullName: string;
  phoneNumber: string; // มาจาก IdentityUser พื้นฐาน
  status: boolean;
  createdAt: string | Date; // วันที่ใน JSON มักจะมาเป็น string
  address?: Address | null; // ใส่ ? เพื่อบอกว่าอาจจะไม่มีที่อยู่ก็ได้ (Nullable)
  roles: string | string[];
}

// 2. Interface สำหรับที่อยู่ (อิงตาม AddressDto )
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
// เอาไว้อ้างอิงตอนกด Submit ฟอร์ม Register ฝั่ง Frontend
export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
  phoneNumber: string;
}