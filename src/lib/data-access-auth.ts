import { API_BASE, handleResponse } from './api';
import { getCartId } from './data-access-cart';
import type { LoginResponse, Order, User } from './types';

const TOKEN_KEY = 'poly.token';
const USER_KEY = 'poly.user';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getStoredUser(): User | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export function isLoggedIn(): boolean {
  return !!getToken();
}

function authHeaders(extra?: Record<string, string>): HeadersInit {
  const token = getToken();
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

export async function login(
  email: string,
  password: string
): Promise<LoginResponse> {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await handleResponse<LoginResponse>(res);
  setToken(data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  return data;
}

export function logout(): void {
  clearToken();
}

// Checkout needs both the cart id and the bearer token.
export async function checkout(): Promise<Order> {
  const res = await fetch(`${API_BASE}/api/checkout`, {
    method: 'POST',
    headers: authHeaders({ 'x-cart-id': getCartId() }),
  });
  return handleResponse<Order>(res);
}

export async function getOrders(): Promise<Order[]> {
  const res = await fetch(`${API_BASE}/api/orders`, {
    headers: authHeaders(),
  });
  return handleResponse<Order[]>(res);
}
