export interface Cart {
  id: number;
  userId: string;
  cartItems: CartItem[];
  paymentIntentId?: string; 
  clientSecret?: string;
}

export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  price: number;
  imageUrl: string;
  
  // ⭐️ สิ่งที่แก้ไข: ลบ condition เดิมทิ้ง แล้วใช้ 2 ตัวนี้แทน
  conditionGrade: string;
  defectDescription?: string;
  
  quantity: number;
  
  // ⭐️ เพิ่มสต๊อกจริงที่ดึงมาจาก Backend เพื่อเอาไว้ดักลูกค้าบนหน้าเว็บ
  quantityInStock: number; 
}