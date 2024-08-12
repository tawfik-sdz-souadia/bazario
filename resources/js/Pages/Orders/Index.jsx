import MainLayout from "@/Layouts/MainLayout";
import { Link, Head } from "@inertiajs/react";
import { Package } from "lucide-react";

const statusColors = {
  pending:    "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipped:    "bg-purple-100 text-purple-700",
  delivered:  "bg-green-100 text-green-700",
  cancelled:  "bg-red-100 text-red-700",
};

export default function OrdersIndex({ orders, auth }) {
  return (
    <MainLayout auth={auth}>
      <Head title="My Orders" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">My Orders</h1>
        {orders.data.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <Package size={56} className="mx-auto mb-4 opacity-30" />
            <p className="font-medium">No orders yet.</p>
            <Link href="/products" className="btn-primary mt-6 inline-flex">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.data.map(order => (
              <Link key={order.id} href={`/orders/${order.id}`} className="card p-5 flex items-center gap-6 hover:shadow-md transition block">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{order.order_number}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{order.items_count} item{order.items_count !== 1 ? "s" : ""} Â· {new Date(order.created_at).toLocaleDateString()}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[order.status] || "bg-gray-100 text-gray-600"}`}>{order.status}</span>
                <span className="font-bold text-gray-900 text-lg">${parseFloat(order.total).toFixed(2)}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}