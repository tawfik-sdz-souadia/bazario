import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import { DollarSign, ShoppingBag, Package, Users, AlertTriangle } from "lucide-react";

const statusColors = {
  pending:    "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipped:    "bg-purple-100 text-purple-700",
  delivered:  "bg-green-100 text-green-700",
  cancelled:  "bg-red-100 text-red-700",
};

export default function AdminDashboard({ stats, recentOrders, lowStock }) {
  const statCards = [
    { label: "Total Revenue",  value: `$${parseFloat(stats.total_revenue).toFixed(2)}`, icon: DollarSign, color: "text-green-600 bg-green-50" },
    { label: "Total Orders",   value: stats.total_orders,   icon: ShoppingBag,  color: "text-blue-600 bg-blue-50" },
    { label: "Products",       value: stats.total_products, icon: Package,      color: "text-brand-600 bg-brand-50" },
    { label: "Customers",      value: stats.total_users,    icon: Users,        color: "text-purple-600 bg-purple-50" },
  ];

  return (
    <AdminLayout title="Dashboard">
      <Head title="Admin Dashboard" />

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-6 flex items-center gap-5">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
              <Icon size={22} />
            </div>
            <div>
              <p className="text-sm text-gray-500">{label}</p>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="card xl:col-span-2 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm text-brand-500 hover:underline">View all</Link>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                {["Order","Customer","Status","Total"].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentOrders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 font-medium text-brand-600">{order.order_number}</td>
                  <td className="px-5 py-3 text-gray-600">{order.user?.name}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${statusColors[order.status]||""}`}>{order.status}</span>
                  </td>
                  <td className="px-5 py-3 font-semibold">${parseFloat(order.total).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Low Stock */}
        <div className="card overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center gap-2">
            <AlertTriangle size={16} className="text-amber-500" />
            <h2 className="font-semibold text-gray-900">Low Stock Alert</h2>
          </div>
          <ul className="divide-y divide-gray-100">
            {lowStock.map(p => (
              <li key={p.id} className="px-5 py-3 flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-gray-900 line-clamp-1">{p.name}</p>
                  {p.sku && <p className="text-xs text-gray-400">{p.sku}</p>}
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.stock === 0 ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600"}`}>
                  {p.stock} left
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AdminLayout>
  );
}