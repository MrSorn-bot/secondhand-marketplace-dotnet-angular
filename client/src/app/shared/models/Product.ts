import { Review } from "./Review";

export interface Product {
  
  id: number;
  name: string;
  description?: string;
  price: number;
  
  // ⭐️ เพิ่มฟิลด์ใหม่สำหรับมือสอง
  originalPrice?: number;
  conditionGrade: number; 
  defectDescription?: string;
  usageDuration?: string;
  isAccessoriesComplete: boolean;
  hasWarranty: boolean;
  warrantyExpiryDate?: Date;
  exchangeAvailable: boolean;
  exchangePreference?: string;
 status: number | string; 
  categoryId?: number;
  quantity: number  ;
  imageUrl?: string;
  shopId: number;
  shopName: string;
  categoryName: string;
  sellerId: string;
  shopProvince?: string;
  averageRating: number;
  totalReviews: number;
  reviews?: Review[];
  
}

export enum ProductStatus {
  Active = 0,
  Sold = 1
}
