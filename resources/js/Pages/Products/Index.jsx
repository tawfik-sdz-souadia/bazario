import MainLayout from "@/Layouts/MainLayout";
import ProductCard from "@/Components/ProductCard";
import { Link, router, usePage } from "@inertiajs/react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

export default function ProductsIndex({ products, categories, filters, auth }) {
  const [search, setSearch] = useState(filters.search || "");

  const applyFilter = (params) => {
    router.get("/products", { ...filters, ...params }, { preserveState: true });
  };

  return (
    <MainLayout auth={auth}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full md:w-56 shrink-0">
            <div className="card p-5 sticky top-20">
              <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <SlidersHorizontal size={16} /> Categories
              </h2>
              <ul className="space-y-1 text-sm">
                <li>
                  <button
                    onClick={() => applyFilter({ category: "" })}
                    className={`w-full text-left px-3 py-2 rounded-lg transition ${!filters.category ? "bg-brand-50 text-brand-600 font-medium" : "text-gray-600 hover:bg-gray-50"}`}
                  >
                    All Products
                  </button>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => applyFilter({ category: cat.slug })}
                      className={`w-full text-left px-3 py-2 rounded-lg transition ${filters.category === cat.slug ? "bg-brand-50 text-brand-600 font-medium" : "text-gray-600 hover:bg-gray-50"}`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  className="input pl-10"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && applyFilter({ search })}
                />
              </div>
              <select
                className="input w-auto"
                value={filters.sort || "latest"}
                onChange={(e) => applyFilter({ sort: e.target.value })}
              >
                <option value="latest">Latest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>

            {products.data.length === 0 ? (
              <div className="text-center py-24 text-gray-400">
                <ShoppingCart size={48} className="mx-auto mb-4 opacity-30" />
                <p className="text-lg font-medium">No products found.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {products.data.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
                {/* Pagination */}
                <div className="flex justify-center gap-2 mt-10">
                  {products.links.map((link, i) => (
                    <button
                      key={i}
                      disabled={!link.url}
                      onClick={() => link.url && router.get(link.url)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${link.active ? "bg-brand-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40"}`}
                      dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}