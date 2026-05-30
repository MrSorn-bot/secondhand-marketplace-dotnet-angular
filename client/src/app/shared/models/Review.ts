
export interface Review {
  id: number;
  shopId: number;     // ⭐️ เพิ่ม shopId ให้ตรงกับ Backend
  productId: number;
  reviewerName: string;
  rating: number;
  comment?: string;
  imageUrl?: string;
  createdAt: string;
}