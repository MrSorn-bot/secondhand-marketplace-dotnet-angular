export interface Order {
  id: number;
  shopName: string;
  totalAmount: number;
  status: string;
  trackingNumber?: string;
  shippingProvider?: string;
  createdAt: Date;
  orderItems: OrderItem[];
}

export interface OrderItem {
  productId: number;
  productName: string;
  productImageUrl: string;
  price: number;
  quantity: number;
}