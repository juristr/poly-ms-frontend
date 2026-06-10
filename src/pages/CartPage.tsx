import { Link, useNavigate } from 'react-router-dom';
import { Button, IconButton, Price } from '@juristr/tusky-design';
import { Trash2 } from 'lucide-react';
import { useCart } from '../lib/cart-context';

export function CartPage() {
  const { cart, loading, error, remove } = useCart();
  const navigate = useNavigate();

  const items = cart?.items ?? [];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Your cart</h1>

      {loading && <p className="py-16 text-center text-gray-500">Loading…</p>}
      {error && (
        <p className="py-16 text-center text-orange-600">
          Could not load cart: {error}
        </p>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="py-16 text-center">
          <p className="mb-4 text-gray-500">Your cart is empty.</p>
          <Link to="/">
            <Button variant="primary">Browse products</Button>
          </Link>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <>
          <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
            {items.map((item) => (
              <li
                key={item.productId}
                className="flex items-center justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-gray-900">
                    {item.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.qty} × <Price price={item.price} size="sm" />
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Price price={item.lineTotal} size="md" />
                  <IconButton
                    icon={<Trash2 size={18} />}
                    label={`Remove ${item.name}`}
                    onClick={() => void remove(item.productId)}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-lg font-semibold text-gray-900">Total</span>
            <Price price={cart?.total ?? 0} size="lg" />
          </div>

          <div className="mt-6 flex justify-end">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/checkout')}
            >
              Checkout
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
