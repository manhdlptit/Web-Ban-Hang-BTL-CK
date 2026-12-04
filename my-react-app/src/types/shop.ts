// Mạnh-code, Quyen-code
export type { Role, User } from './user'; // Mạnh-code

// Quyen-code: bắt đầu
export interface Category {
  _id: string;
  name: string;
  icon: string;
}

export type ShopStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export interface Shop {
  _id: string;
  name: string;
  description: string;
  logo: string;
  phone: string;
  status: ShopStatus;
  reason: string;
  owner?: string | { _id: string; name: string; email?: string };
  productCount?: number;
  createdAt: string;
}

export interface ShopRef {
  _id: string;
  name: string;
  logo?: string;
  status?: ShopStatus;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  category: Category | string;
  shop: ShopRef | string;
  active: boolean;
  hidden: boolean;
  hiddenReason: string;
  sold: number;
  ratingAvg: number;
  ratingCount: number;
}
// Quyen-code: kết thúc

