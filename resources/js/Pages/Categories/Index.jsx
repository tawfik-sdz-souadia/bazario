import MainLayout from "@/Layouts/MainLayout";
import { Link, Head } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";

export default function CategoriesIndex({ categories, auth }) {
  return (
    <MainLayout auth={auth}>
      <Head title="Shop by Category" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl font-bold text-gray-900 mb-3">Shop by Category</h1>
        <p className="text-gray-500 mb-10">Browse our curated selection of categories.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5">
          {categories.map(cat => (
            <Link key={cat.id} href={`/categories/${cat.slug}`}
              className="card group p-8 flex flex-col items-start hover:shadow-md transition hover:border-brand-200"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center mb-5 group-hover:bg-brand-100 transition text-brand-500 text-2xl font-display font-bold">
                {cat.name[0]}
              </div>
              <h2 className="font-semibold text-gray-900 text-lg mb-1 group-hover:text-brand-500 transition">{cat.name}</h2>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{cat.description}</p>
              <span className="text-xs text-gray-400">{cat.active_products_count} products</span>
              <div className="mt-auto pt-4 flex items-center gap-1 text-brand-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition">
                Shop now <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}