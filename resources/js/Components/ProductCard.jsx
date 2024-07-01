import { Link } from "@inertiajs/react";
import { ShoppingCart, Heart } from "lucide-react";

export default function ProductCard({ product }) {
  const hasDiscount = product.compare_price && product.compare_price > product.price;
  const discount    = hasDiscount
    ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
    : 0;

  return (
    <div className="card group overflow-hidden transition hover:shadow-md">
      <div className="relative bg-gray-100 aspect-square overflow-hidden">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300">
            <ShoppingCart size={48} />
          </div>
        )}
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}
        {!product.in_stock && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="text-gray-500 font-semibold text-sm">Out of Stock</span>
          </div>
        )}
        <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition hover:text-red-500">
          <Heart size={15} />
        </button>
      </div>
      <div className="p-4">
        <p className="text-xs text-brand-500 font-medium mb-1">{product.category?.name}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-2 line-clamp-2 hover:text-brand-500 transition">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-gray-900">${product.price}</span>
            {hasDiscount && (
              <span className="text-sm text-gray-400 line-through">${product.compare_price}</span>
            )}
          </div>
          <button className="w-9 h-9 rounded-lg bg-brand-500 text-white flex items-center justify-center hover:bg-brand-600 transition disabled:opacity-40" disabled={!product.stock}>
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}