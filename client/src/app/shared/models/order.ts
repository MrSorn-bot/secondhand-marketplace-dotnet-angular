export interface Order {
  id: number;
  shopName: string;
  totalAmount: number;
  status: string;
  trackingNumber?: string;
  shippingProvider?: string;
  createdAt: Date;
  orderItems: OrderItem[];
  // ถ้ามีเรื่องที่อยู่ด้วย สามารถเพิ่ม shippingAddress: any; เข้าไปได้ครับ
}

export interface OrderItem {
  productId: number;
  productName: string;
  productImageUrl: string;
  
  // ⭐️ สิ่งที่แก้ไข: เพิ่ม 2 ตัวนี้เพื่อเก็บภาพจำสภาพสินค้าลงใบเสร็จ
  conditionGrade: string;
  defectDescription?: string;
  
  price: number;
  quantity: number;
}