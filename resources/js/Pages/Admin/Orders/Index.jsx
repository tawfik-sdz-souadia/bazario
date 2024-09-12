import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import { Search, Eye } from "lucide-react";
import { useState } from "react";

const statusColors = {
  pending:    "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipped:    "bg-purple-100 text-purple-700",
  delivered:  "bg-green-100 text-green-700",
  cancelled:  "bg-red-100 text-red-700",
};

export default function AdminOrdersIndex({ orders, filters }) {
  const [search, setSearch] = useState(filters.search || "");

  return (
    <AdminLayout title="Orders">
      <Head title="Admin - Orders" />
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative w-72">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="input pl-9 text-sm" placeholder="Search orders..." value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === "Enter" && router.get("/admin/orders", { search, status: filters.status })}
          />
        </div>
        <select className="input w-auto text-sm" value={filters.status || ""}
          onChange={e => router.get("/admin/orders", { search, status: e.target.value })}
        >
          <option value="">All Statuses</option>
          {["pending","processing","shipped","delivered","cancelled"].map(s => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b">
            <tr>{["Order #","Customer","Date","Status","Payment","Total",""].map(h=><th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.data.map(order => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-5 py-3 font-medium text-brand-600">{order.order_number}</td>
                <td className="px-5 py-3 text-gray-700">{order.user?.name}</td>
                <td className="px-5 py-3 text-gray-500">{new Date(order.created_at).toLocaleDateString()}</td>
                <td className="px-5 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${statusColors[order.status]||""}`}>{order.status}</span>
                </td>
                <td className="px-5 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${order.payment_status==="paid"?"bg-green-100 text-green-700":"bg-gray-100 text-gray-500"}`}>{order.payment_status}</span>
                </td>
                <td className="px-5 py-3 font-bold">${parseFloat(order.total).toFixed(2)}</td>
                <td className="px-5 py-3 text-right">
                  <Link href={`/admin/orders/${order.id}`} className="p-1.5 hover:text-brand-500 text-gray-400 transition inline-flex"><Eye size={15}/></Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}