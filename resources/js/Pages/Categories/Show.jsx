import MainLayout from "@/Layouts/MainLayout";
import ProductCard from "@/Components/ProductCard";
import { Link, Head, router } from "@inertiajs/react";
import { ChevronLeft } from "lucide-react";

export default function CategoryShow({ category, products, auth }) {
  return (
    <MainLayout auth={auth}>
      <Head title={category.name} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/categories" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-500 mb-6 transition">
          <ChevronLeft size={16} /> Categories
        </Link>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-gray-900">{category.name}</h1>
            {category.description && <p className="text-gray-500 mt-1">{category.description}</p>}
          </div>
          <span className="text-sm text-gray-400">{products.total} products</span>
        </div>

        {products.data.length === 0 ? (
          <p className="text-gray-400 text-center py-20">No products in this category yet.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.data.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}

        {products.last_page > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {products.links.map((link, i) => (
              <button key={i} disabled={!link.url}
                onClick={() => link.url && router.get(link.url)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${link.active ? "bg-brand-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40"}`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}