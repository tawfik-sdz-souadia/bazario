import MainLayout from "@/Layouts/MainLayout";
import { Link } from "@inertiajs/react";
import { ArrowRight, Star, Truck, ShieldCheck, RefreshCw } from "lucide-react";

export default function Home({ auth }) {
  return (
    <MainLayout auth={auth}>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-50 to-orange-50 py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block bg-brand-100 text-brand-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              Summer Collection 2024
            </span>
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Discover Products <br />
              <span className="text-brand-500">You'll Love</span>
            </h1>
            <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto lg:mx-0">
              Curated goods from independent makers. Quality, craftsmanship, and style â€” all in one place.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link href="/products" className="btn-primary gap-2">
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link href="/categories" className="btn-secondary">Browse Categories</Link>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="w-80 h-80 bg-brand-200 rounded-full opacity-40 blur-3xl absolute" />
            <div className="relative w-72 h-72 bg-white rounded-3xl shadow-2xl flex items-center justify-center">
              <span className="font-display text-8xl text-brand-200">B</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Truck,       title: "Free Shipping",     desc: "On all orders over $50" },
            { icon: ShieldCheck, title: "Secure Payments",   desc: "100% protected checkout" },
            { icon: RefreshCw,   title: "Easy Returns",      desc: "30-day hassle-free returns" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-8 flex gap-5 items-start">
              <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                <Icon size={22} className="text-brand-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}