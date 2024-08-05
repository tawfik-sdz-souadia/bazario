import MainLayout from "@/Layouts/MainLayout";
import { Link, Head } from "@inertiajs/react";
import { CheckCircle, Package } from "lucide-react";

export default function CheckoutSuccess({ order, auth }) {
  return (
    <MainLayout auth={auth}>
      <Head title="Order Placed!" />
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-500" />
        </div>
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-3">Order Confirmed!</h1>
        {order && (
          <p className="text-gray-500 mb-2">Order number: <span className="font-semibold text-gray-900">{order.order_number}</span></p>
        )}
        <p className="text-gray-500 mb-10">Thank you for your purchase. You'll receive a confirmation email shortly.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {order && <Link href={`/orders/${order.id}`} className="btn-secondary gap-2"><Package size={16} /> View Order</Link>}
          <Link href="/products" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    </MainLayout>
  );
}