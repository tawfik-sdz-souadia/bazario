import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router, useForm } from "@inertiajs/react";
import { ChevronLeft, MapPin } from "lucide-react";

const statusColors = {
  pending:"bg-yellow-100 text-yellow-700", processing:"bg-blue-100 text-blue-700",
  shipped:"bg-purple-100 text-purple-700", delivered:"bg-green-100 text-green-700",
  cancelled:"bg-red-100 text-red-700",
};

export default function AdminOrderShow({ order }) {
  const { data, setData, patch, processing } = useForm({ status: order.status });
  const addr = order.shipping_address;

  const updateStatus = () => patch(`/admin/orders/${order.id}/status`);

  return (
    <AdminLayout title={`Order ${order.order_number}`}>
      <Head title={`Order ${order.order_number}`} />
      <Link href="/admin/orders" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-500 mb-6 transition">
        <ChevronLeft size={16}/> Back to Orders
      </Link>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-5">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-bold text-gray-900 text-lg">{order.order_number}</h2>
                <p className="text-sm text-gray-500">{new Date(order.created_at).toLocaleString()}</p>
              </div>
              <span className={`text-sm font-semibold px-3 py-1.5 rounded-full capitalize ${statusColors[order.status]||""}`}>{order.status}</span>
            </div>
            <table className="w-full text-sm">
              <thead className="text-gray-500 text-xs border-b">
                <tr>{["Product","Price","Qty","Total"].map(h=><th key={h} className="pb-2 text-left">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {order.items.map(item => (
                  <tr key={item.id} className="py-2">
                    <td className="py-3 font-medium text-gray-900">{item.product_name}</td>
                    <td className="py-3 text-gray-600">${parseFloat(item.price).toFixed(2)}</td>
                    <td className="py-3 text-gray-600">{item.quantity}</td>
                    <td className="py-3 font-semibold">${parseFloat(item.total).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="border-t mt-4 pt-4 text-sm space-y-2">
              <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>${parseFloat(order.subtotal).toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-600"><span>Shipping</span><span>{order.shipping==0?"Free":`$${parseFloat(order.shipping).toFixed(2)}`}</span></div>
              <div className="flex justify-between text-gray-600"><span>Tax</span><span>${parseFloat(order.tax).toFixed(2)}</span></div>
              <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total</span><span>${parseFloat(order.total).toFixed(2)}</span></div>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Update Status</h3>
            <select className="input mb-4" value={data.status} onChange={e => setData("status", e.target.value)}>
              {["pending","processing","shipped","delivered","cancelled"].map(s=>(
                <option key={s} value={s}>{s.charAt(0).toUpperCase()+s.slice(1)}</option>
              ))}
            </select>
            <button className="btn-primary w-full" onClick={updateStatus} disabled={processing}>Update Status</button>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><MapPin size={15}/>Shipping</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              {addr.first_name} {addr.last_name}<br/>
              {addr.address}<br/>
              {addr.city}, {addr.state} {addr.zip}<br/>
              {addr.country}
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Customer</h3>
            <p className="text-sm font-medium text-gray-900">{order.user?.name}</p>
            <p className="text-xs text-gray-500">{order.user?.email}</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}