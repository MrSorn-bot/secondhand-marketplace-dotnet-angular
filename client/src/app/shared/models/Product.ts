export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  condition: string;
  exchangeAvailable: boolean;
  status: ProductStatus;
  quantity: number;
  imageUrl?: string;
  createdAt: Date;
  shopId: number;
  shopName: string;
  categoryId: number;
  categoryName: string;
}

export enum ProductStatus {
  Active = 0,
  Sold = 1
}