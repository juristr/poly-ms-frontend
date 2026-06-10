import { useState } from 'react';
import { Badge, Button, Price, Rating } from '@juristr/tusky-design';
import { Check, ShoppingCart } from 'lucide-react';
import type { Product } from '../lib/types';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (qty: number) => Promise<void> | void;
}

export function ProductDetail({ product, onAddToCart }: ProductDetailProps) {
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const onSale =
    product.originalPrice != null && product.originalPrice > product.price;

  async function handleAdd() {
    setAdding(true);
    setAdded(false);
    try {
      await onAddToCart(qty);
      setAdded(true);
    } finally {
      setAdding(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div className="relative overflow-hidden rounded-xl bg-gray-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover"
        />
        {onSale && (
          <div className="absolute left-3 top-3">
            <Badge variant="sale">Sale</Badge>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <span className="text-sm uppercase tracking-wide text-gray-400">
          {product.category}
        </span>
        <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
        <Rating value={product.rating} showCount size="md" />
        <Price
          price={product.price}
          originalPrice={product.originalPrice}
          size="lg"
        />
        <p className="leading-relaxed text-gray-600">{product.description}</p>

        <div className="mt-2 flex items-center gap-3">
          <label htmlFor="qty" className="text-sm text-gray-600">
            Quantity
          </label>
          <input
            id="qty"
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
            className="w-20 rounded-md border border-gray-300 px-3 py-2"
          />
        </div>

        <div className="mt-2 flex items-center gap-3">
          <Button
            variant="primary"
            size="lg"
            onClick={handleAdd}
            disabled={adding}
            leftIcon={
              added ? <Check size={18} /> : <ShoppingCart size={18} />
            }
          >
            {added ? 'Added to cart' : adding ? 'Adding…' : 'Add to cart'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
