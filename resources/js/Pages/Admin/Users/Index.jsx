import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import { Search, Eye } from "lucide-react";
import { useState } from "react";

export default function AdminUsersIndex({ users, filters }) {
  const [search, setSearch] = useState(filters.search || "");
  return (
    <AdminLayout title="Users">
      <Head title="Admin - Users" />
      <div className="flex items-center gap-3 mb-6">
        <div className="relative w-72">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
          <input className="input pl-9 text-sm" placeholder="Search users..." value={search}
            onChange={e=>setSearch(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&router.get("/admin/users",{search})}
          />
        </div>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500 uppercase border-b">
            <tr>{["Customer","Email","Orders","Joined",""].map(h=><th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.data.map(user=>(
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-5 py-3 font-medium text-gray-900">{user.name}</td>
                <td className="px-5 py-3 text-gray-500">{user.email}</td>
                <td className="px-5 py-3 text-gray-600">{user.orders_count}</td>
                <td className="px-5 py-3 text-gray-400">{new Date(user.created_at).toLocaleDateString()}</td>
                <td className="px-5 py-3 text-right">
                  <Link href={`/admin/users/${user.id}`} className="p-1.5 hover:text-brand-500 text-gray-400 inline-flex transition"><Eye size={15}/></Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}