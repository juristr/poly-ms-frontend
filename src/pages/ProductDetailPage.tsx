import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductDetail } from '../components/ProductDetail';
import { getProduct } from '../lib/data-access-products';
import { useCart } from '../lib/cart-context';
import type { Product } from '../lib/types';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setError(null);
    getProduct(id)
      .then((data) => {
        if (active) setProduct(data);
      })
      .catch((err: unknown) => {
        if (active)
          setError(err instanceof Error ? err.message : 'Failed to load product');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Link to="/" className="mb-6 inline-block text-sm text-indigo-600 hover:underline">
        ← Back to products
      </Link>

      {loading && <p className="py-16 text-center text-gray-500">Loading…</p>}
      {error && (
        <p className="py-16 text-center text-orange-600">
          Could not load product: {error}
        </p>
      )}
      {!loading && !error && product && (
        <ProductDetail
          product={product}
          onAddToCart={(qty) => add(product.id, qty)}
        />
      )}
    </div>
  );
}

export default ProductDetailPage;
