import { API_BASE, handleResponse } from './api';
import type { Product } from './types';

export async function getProducts(category?: string): Promise<Product[]> {
  const url = new URL(`${API_BASE}/api/products`);
  if (category) url.searchParams.set('category', category);
  const res = await fetch(url.toString());
  return handleResponse<Product[]>(res);
}

export async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`${API_BASE}/api/products/${id}`);
  return handleResponse<Product>(res);
}
