import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Button, Price } from '@juristr/tusky-design';
import { CheckCircle2 } from 'lucide-react';
import { useCart } from '../lib/cart-context';
import { checkout, isLoggedIn } from '../lib/data-access-auth';
import type { Order } from '../lib/types';

export function CheckoutPage() {
  const { cart, refresh } = useCart();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<Order | null>(null);

  // Checkout requires login. Bounce to /login, remembering where we came from.
  if (!isLoggedIn()) {
    return <Navigate to="/login" state={{ from: '/checkout' }} replace />;
  }

  async function handlePlaceOrder() {
    setPlacing(true);
    setError(null);
    try {
      const placed = await checkout();
      setOrder(placed);
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed');
    } finally {
      setPlacing(false);
    }
  }

  if (order) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <CheckCircle2 className="mx-auto mb-4 text-indigo-600" size={48} />
        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          Order confirmed
        </h1>
        <p className="mb-1 text-gray-600">
          Thanks! Your order <code>{order.id}</code> has been placed.
        </p>
        <div className="mb-6 flex items-center justify-center gap-2 text-gray-700">
          <span>Total paid:</span>
          <Price price={order.total} size="md" />
        </div>
        <Link to="/">
          <Button variant="primary">Continue shopping</Button>
        </Link>
      </div>
    );
  }

  const items = cart?.items ?? [];

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Checkout</h1>

      {items.length === 0 ? (
        <div className="py-16 text-center">
          <p className="mb-4 text-gray-500">Your cart is empty.</p>
          <Link to="/">
            <Button variant="primary">Browse products</Button>
          </Link>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
            {items.map((item) => (
              <li
                key={item.productId}
                className="flex items-center justify-between p-4"
              >
                <span className="text-gray-700">
                  {item.qty} × {item.name}
                </span>
                <Price price={item.lineTotal} size="sm" />
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-lg font-semibold text-gray-900">Total</span>
            <Price price={cart?.total ?? 0} size="lg" />
          </div>

          {error && <p className="mt-4 text-sm text-orange-600">{error}</p>}

          <div className="mt-6 flex justify-between">
            <Button variant="ghost" onClick={() => navigate('/cart')}>
              Back to cart
            </Button>
            <Button
              variant="primary"
              size="lg"
              onClick={handlePlaceOrder}
              disabled={placing}
            >
              {placing ? 'Placing order…' : 'Place order'}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default CheckoutPage;
