import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  addToCart as apiAdd,
  getCart,
  removeFromCart as apiRemove,
} from './data-access-cart';
import type { Cart } from './types';

interface CartContextValue {
  cart: Cart | null;
  count: number;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  add: (productId: string, qty?: number) => Promise<void>;
  remove: (productId: string) => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setCart(await getCart());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load cart');
    } finally {
      setLoading(false);
    }
  }, []);

  const add = useCallback(async (productId: string, qty = 1) => {
    setCart(await apiAdd(productId, qty));
  }, []);

  const remove = useCallback(async (productId: string) => {
    setCart(await apiRemove(productId));
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const count = cart?.items.reduce((sum, item) => sum + item.qty, 0) ?? 0;

  return (
    <CartContext.Provider
      value={{ cart, count, loading, error, refresh, add, remove }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
