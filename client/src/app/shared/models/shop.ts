import { Address } from './user';

export interface Shop {
  id: number;
  userId: string;
  shopName: string;
  description: string;
  shopPhoneNumber: string;
  status: string;
  createdAt: string | Date;
  shopAddress?: Address | null;
  logo?: string; 
}

export interface ShopCreateData {
  shopName: string;
  description: string;
  shopPhoneNumber: string;
  shopAddress?: Address; // ถ้าอยากให้กรอกที่อยู่ตอนสร้างร้านเลย
}