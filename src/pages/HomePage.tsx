import { useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { ProductGrid } from '../components/ProductGrid';
import { getProducts } from '../lib/data-access-products';
import type { Product } from '../lib/types';

export function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getProducts(category ?? undefined)
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((err: unknown) => {
        if (active)
          setError(err instanceof Error ? err.message : 'Failed to load products');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [category]);

  // Categories are derived from whatever the gateway returns (unfiltered view).
  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean));
    return Array.from(set).sort();
  }, [products]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-500">Browse the PolyShop catalog.</p>
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCategory(null)}
              className={clsx(
                'rounded-full px-3 py-1 text-sm',
                category === null
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              )}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={clsx(
                  'rounded-full px-3 py-1 text-sm',
                  category === c
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      {loading && <p className="py-16 text-center text-gray-500">Loading…</p>}
      {error && (
        <p className="py-16 text-center text-orange-600">
          Could not load products: {error}
        </p>
      )}
      {!loading && !error && <ProductGrid products={products} />}
    </div>
  );
}

export default HomePage;
