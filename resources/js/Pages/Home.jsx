import MainLayout from "@/Layouts/MainLayout";
import ProductCard from "@/Components/ProductCard";
import { Link } from "@inertiajs/react";
import { ArrowRight, Truck, ShieldCheck, RefreshCw } from "lucide-react";

export default function Home({ auth, featuredProducts, categories }) {
  return (
    <MainLayout auth={auth}>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-50 via-orange-50 to-white py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-brand-100 text-brand-600 text-xs font-semibold px-3 py-1 rounded-full mb-5">
            Now Live â€” Season Deals Up to 40% Off
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-6">
            Shop with <span className="text-brand-500">Confidence</span>
          </h1>
          <p className="text-gray-500 text-xl max-w-xl mx-auto mb-10">
            Thousands of curated products. Fast shipping. Easy returns.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/products" className="btn-primary gap-2 text-base px-7 py-3">
              Start Shopping <ArrowRight size={18} />
            </Link>
            <Link href="/categories" className="btn-secondary text-base px-7 py-3">Browse Categories</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y bg-white py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center text-sm">
          {[
            { icon: Truck,       title: "Free Shipping on $50+",  desc: "Fast & reliable delivery" },
            { icon: ShieldCheck, title: "Secure Checkout",        desc: "256-bit SSL encryption" },
            { icon: RefreshCw,   title: "30-Day Returns",         desc: "No questions asked" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-2">
              <Icon size={22} className="text-brand-500" />
              <p className="font-semibold text-gray-900">{title}</p>
              <p className="text-gray-400 text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts?.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-gray-500 mt-1">Hand-picked favorites</p>
            </div>
            <Link href="/products?featured=1" className="text-brand-500 text-sm font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight size={14}/>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* Categories */}
      {categories?.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-8 text-center">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map(cat => (
                <Link key={cat.id} href={`/categories/${cat.slug}`}
                  className="card p-5 text-center hover:shadow-md transition hover:border-brand-200 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mx-auto mb-3 group-hover:bg-brand-100 transition font-display font-bold text-brand-400 text-lg">
                    {cat.name[0]}
                  </div>
                  <p className="text-sm font-medium text-gray-700 group-hover:text-brand-500 transition line-clamp-1">{cat.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </MainLayout>
  );
}