import MainLayout from "@/Layouts/MainLayout";
import ProductCard from "@/Components/ProductCard";
import { ShoppingCart, Star, Truck, ChevronLeft } from "lucide-react";
import { Link } from "@inertiajs/react";

export default function ProductShow({ product, related, auth }) {
  return (
    <MainLayout auth={auth}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/products" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-500 mb-6 transition">
          <ChevronLeft size={16} /> Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="bg-gray-100 rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
            {product.images?.[0] ? (
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <ShoppingCart size={80} className="text-gray-300" />
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-sm text-brand-500 font-medium mb-2">{product.category?.name}</p>
            <h1 className="font-display text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-gray-900">${product.price}</span>
              {product.compare_price && (
                <span className="text-xl text-gray-400 line-through">${product.compare_price}</span>
              )}
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-8">{product.short_description}</p>

            <div className="flex gap-3 mb-8">
              <button
                className="btn-primary flex-1 gap-2 py-3 disabled:opacity-40"
                disabled={!product.stock}
              >
                <ShoppingCart size={18} />
                {product.stock ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 rounded-xl p-4">
              <Truck size={16} className="text-brand-500" />
              Free shipping on orders over $50
            </div>

            {product.sku && (
              <p className="text-xs text-gray-400 mt-4">SKU: {product.sku}</p>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </MainLayout>
  );
}