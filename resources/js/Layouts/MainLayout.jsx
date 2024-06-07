import { Link } from "@inertiajs/react";
import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { useState } from "react";

export default function MainLayout({ children, auth }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="font-display text-2xl font-bold text-brand-500 tracking-tight">
              Bazario
            </Link>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
              <Link href="/products" className="hover:text-brand-500 transition">Shop</Link>
              <Link href="/categories" className="hover:text-brand-500 transition">Categories</Link>
              <Link href="/about" className="hover:text-brand-500 transition">About</Link>
            </nav>
            <div className="flex items-center gap-4">
              <button className="text-gray-500 hover:text-brand-500 transition"><Search size={20} /></button>
              <Link href="/cart" className="relative text-gray-500 hover:text-brand-500 transition">
                <ShoppingCart size={20} />
              </Link>
              {auth?.user ? (
                <Link href="/dashboard" className="btn-primary text-xs py-2">Dashboard</Link>
              ) : (
                <Link href="/login" className="btn-primary text-xs py-2">Sign In</Link>
              )}
              <button className="md:hidden text-gray-500" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3 text-sm font-medium text-gray-700">
            <Link href="/products" className="block hover:text-brand-500">Shop</Link>
            <Link href="/categories" className="block hover:text-brand-500">Categories</Link>
            <Link href="/about" className="block hover:text-brand-500">About</Link>
          </div>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-gray-900 text-gray-400 text-sm py-10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display text-white text-lg mb-2">Bazario</p>
          <p>&copy; {new Date().getFullYear()} Bazario. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}