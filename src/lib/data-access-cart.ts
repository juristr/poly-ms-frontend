import { API_BASE, handleResponse } from './api';
import type { Cart } from './types';

const CART_ID_KEY = 'poly.cartId';

// Read or lazily create the persistent cart id. Sent as `x-cart-id` on cart calls.
export function getCartId(): string {
  let id = localStorage.getItem(CART_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(CART_ID_KEY, id);
  }
  return id;
}

function cartHeaders(extra?: Record<string, string>): HeadersInit {
  return { 'x-cart-id': getCartId(), ...extra };
}

export async function getCart(): Promise<Cart> {
  const res = await fetch(`${API_BASE}/api/cart`, {
    headers: cartHeaders(),
  });
  return handleResponse<Cart>(res);
}

export async function addToCart(productId: string, qty = 1): Promise<Cart> {
  const res = await fetch(`${API_BASE}/api/cart/items`, {
    method: 'POST',
    headers: cartHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ productId, qty }),
  });
  return handleResponse<Cart>(res);
}

export async function removeFromCart(productId: string): Promise<Cart> {
  const res = await fetch(`${API_BASE}/api/cart/items/${productId}`, {
    method: 'DELETE',
    headers: cartHeaders(),
  });
  return handleResponse<Cart>(res);
}
