import MainLayout from "@/Layouts/MainLayout";
import { Link, router, useForm } from "@inertiajs/react";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from "lucide-react";

export default function CartIndex({ items, total, count, auth }) {
  const updateQty = (item, qty) => {
    router.patch(`/cart/${item.id}`, { quantity: qty }, { preserveScroll: true });
  };

  const remove = (item) => {
    router.delete(`/cart/${item.id}`, { preserveScroll: true });
  };

  if (items.length === 0) {
    return (
      <MainLayout auth={auth}>
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <ShoppingCart size={64} className="mx-auto text-gray-200 mb-6" />
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-3">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Add some products to get started.</p>
          <Link href="/products" className="btn-primary">Browse Products</Link>
        </div>
      </MainLayout>
    );
  }

  const shipping = total >= 50 ? 0 : 9.99;
  const tax      = total * 0.08;
  const grandTotal = total + shipping + tax;

  return (
    <MainLayout auth={auth}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">
          Shopping Cart <span className="text-gray-400 text-xl font-normal">({count} items)</span>
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Items */}
          <div className="flex-1 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="card p-4 flex gap-4 items-center">
                <div className="w-20 h-20 rounded-xl bg-gray-100 shrink-0 overflow-hidden">
                  {item.image
                    ? <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-gray-300"><ShoppingCart size={24}/></div>
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.slug}`} className="font-semibold text-gray-900 text-sm hover:text-brand-500 line-clamp-1">{item.name}</Link>
                  <p className="text-brand-500 font-bold mt-0.5">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQty(item, item.quantity - 1)} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40" disabled={item.quantity <= 1}>
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                  <button onClick={() => updateQty(item, item.quantity + 1)} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40" disabled={item.quantity >= item.stock}>
                    <Plus size={14} />
                  </button>
                </div>
                <div className="text-right min-w-[4rem]">
                  <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => remove(item)} className="text-gray-400 hover:text-red-500 mt-1 transition">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="card p-6 sticky top-20">
              <h2 className="font-semibold text-gray-900 mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span>${total.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span className={shipping === 0 ? "text-green-600 font-medium" : ""}>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
                <div className="border-t pt-3 flex justify-between font-bold text-base"><span>Total</span><span>${grandTotal.toFixed(2)}</span></div>
              </div>
              {shipping > 0 && <p className="text-xs text-gray-400 mt-3">Add ${(50 - total).toFixed(2)} more for free shipping</p>}
              <Link href="/checkout" className="btn-primary w-full mt-6 gap-2">
                Checkout <ArrowRight size={16} />
              </Link>
              <Link href="/products" className="btn-secondary w-full mt-3 text-center">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}