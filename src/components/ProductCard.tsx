import { Link } from 'react-router-dom';
import { Badge, Price, Rating } from '@juristr/tusky-design';
import type { Product } from '../lib/types';

export function ProductCard({ product }: { product: Product }) {
  const onSale =
    product.originalPrice != null && product.originalPrice > product.price;

  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
        {onSale && (
          <div className="absolute left-2 top-2">
            <Badge variant="sale">Sale</Badge>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs uppercase tracking-wide text-gray-400">
          {product.category}
        </span>
        <h3 className="line-clamp-1 font-semibold text-gray-900">
          {product.name}
        </h3>
        <Rating value={product.rating} size="sm" />
        <div className="mt-auto pt-2">
          <Price
            price={product.price}
            originalPrice={product.originalPrice}
            size="md"
          />
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
