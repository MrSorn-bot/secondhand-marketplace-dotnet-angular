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
  condition: string;
  quantity: number;
}