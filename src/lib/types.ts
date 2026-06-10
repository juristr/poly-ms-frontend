// Local DTOs. No shared package — these mirror the gateway's API contract.

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  rating: number;
  category: string;
  originalPrice?: number;
  // Optional; the UI can ignore it.
  stock?: number;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  qty: number;
  lineTotal: number;
}

export interface Cart {
  cartId: string;
  items: CartItem[];
  total: number;
}

export interface User {
  id: string;
  email: string;
  role: string;
  name: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  qty: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  createdAt: string;
  status?: string;
}
