import MainLayout from "@/Layouts/MainLayout";
import { Head, Link } from "@inertiajs/react";
import { ChevronLeft, MapPin } from "lucide-react";

const statusColors = {
  pending:    "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipped:    "bg-purple-100 text-purple-700",
  delivered:  "bg-green-100 text-green-700",
  cancelled:  "bg-red-100 text-red-700",
};

export default function OrderShow({ order, auth }) {
  const addr = order.shipping_address;
  return (
    <MainLayout auth={auth}>
      <Head title={`Order ${order.order_number}`} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/orders" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-500 mb-6 transition">
          <ChevronLeft size={16} /> Back to Orders
        </Link>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-gray-900">{order.order_number}</h1>
            <p className="text-sm text-gray-500 mt-1">{new Date(order.created_at).toLocaleDateString("en-US", { year:"numeric", month:"long", day:"numeric" })}</p>
          </div>
          <span className={`text-sm font-semibold px-3 py-1.5 rounded-full capitalize ${statusColors[order.status] || "bg-gray-100"}`}>{order.status}</span>
        </div>

        <div className="card p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Items</h2>
          <div className="divide-y">
            {order.items.map(item => (
              <div key={item.id} className="py-4 flex justify-between items-center gap-4">
                <div>
                  <p className="font-medium text-gray-900 text-sm">{item.product_name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Qty: {item.quantity} Ã— ${parseFloat(item.price).toFixed(2)}</p>
                </div>
                <span className="font-semibold text-gray-900">${parseFloat(item.total).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 mt-2 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>${parseFloat(order.subtotal).toFixed(2)}</span></div>
            <div className="flex justify-between text-gray-600"><span>Shipping</span><span>{order.shipping == 0 ? "Free" : `$${parseFloat(order.shipping).toFixed(2)}`}</span></div>
            <div className="flex justify-between text-gray-600"><span>Tax</span><span>${parseFloat(order.tax).toFixed(2)}</span></div>
            <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total</span><span>${parseFloat(order.total).toFixed(2)}</span></div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><MapPin size={16} /> Shipping Address</h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            {addr.first_name} {addr.last_name}<br/>
            {addr.address}<br/>
            {addr.city}, {addr.state} {addr.zip}<br/>
            {addr.country}
          </p>
        </div>
      </div>
    </MainLayout>
  );
}