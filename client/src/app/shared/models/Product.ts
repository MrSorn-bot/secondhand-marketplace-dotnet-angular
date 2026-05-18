export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  condition: string;
  exchangeAvailable: boolean;
  status: string;
  quantity: number;
  imageUrl?: string;
  createdAt: Date;
  shopId: number;
  shopName: string;
  categoryId: number;
  categoryName: string;
}