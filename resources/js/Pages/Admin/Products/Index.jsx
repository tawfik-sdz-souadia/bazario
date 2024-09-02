import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import { Plus, Search, Pencil, Trash2, Eye } from "lucide-react";
import { useState } from "react";

export default function AdminProductsIndex({ products }) {
  const [search, setSearch] = useState("");

  const destroy = (product) => {
    if (!confirm(`Delete "${product.name}"?`)) return;
    router.delete(`/admin/products/${product.id}`);
  };

  return (
    <AdminLayout title="Products">
      <Head title="Admin - Products" />
      <div className="flex items-center justify-between mb-6">
        <div className="relative w-72">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input pl-9 text-sm"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === "Enter" && router.get("/admin/products", { search })}
          />
        </div>
        <Link href="/admin/products/create" className="btn-primary gap-2"><Plus size={16} /> Add Product</Link>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b">
            <tr>{["Product","Category","Price","Stock","Status",""].map(h => <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.data.map(product => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-5 py-3">
                  <p className="font-medium text-gray-900 line-clamp-1">{product.name}</p>
                  {product.sku && <p className="text-xs text-gray-400">{product.sku}</p>}
                </td>
                <td className="px-5 py-3 text-gray-600">{product.category?.name}</td>
                <td className="px-5 py-3 font-semibold">${parseFloat(product.price).toFixed(2)}</td>
                <td className="px-5 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${product.stock === 0 ? "bg-red-100 text-red-600" : product.stock <= 10 ? "bg-amber-100 text-amber-600" : "bg-green-100 text-green-600"}`}>
                    {product.stock}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${product.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                    {product.is_active ? "Active" : "Draft"}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2 justify-end">
                    <Link href={`/products/${product.slug}`} className="p-1.5 hover:text-brand-500 text-gray-400 transition"><Eye size={15}/></Link>
                    <Link href={`/admin/products/${product.id}/edit`} className="p-1.5 hover:text-brand-500 text-gray-400 transition"><Pencil size={15}/></Link>
                    <button onClick={() => destroy(product)} className="p-1.5 hover:text-red-500 text-gray-400 transition"><Trash2 size={15}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}