import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm, router } from "@inertiajs/react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";

export default function AdminCategoriesIndex({ categories }) {
  const [editing, setEditing] = useState(null);

  const createForm = useForm({ name:"", description:"", sort_order:0, is_active:true });
  const editForm   = useForm({ name:"", description:"", sort_order:0, is_active:true });

  const startEdit = (cat) => {
    setEditing(cat.id);
    editForm.setData({ name:cat.name, description:cat.description||"", sort_order:cat.sort_order, is_active:cat.is_active });
  };

  const saveEdit = (cat) => {
    editForm.patch(`/admin/categories/${cat.id}`, { onSuccess: () => setEditing(null) });
  };

  const destroy = (cat) => {
    if (!confirm(`Delete "${cat.name}"?`)) return;
    router.delete(`/admin/categories/${cat.id}`);
  };

  return (
    <AdminLayout title="Categories">
      <Head title="Admin - Categories" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create form */}
        <div className="card p-6">
          <h2 className="font-semibold text-gray-900 mb-5 flex items-center gap-2"><Plus size={16}/>New Category</h2>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
              <input className="input" value={createForm.data.name} onChange={e=>createForm.setData("name",e.target.value)} />
              {createForm.errors.name && <p className="text-red-500 text-xs mt-1">{createForm.errors.name}</p>}
            </div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
              <textarea className="input" rows={3} value={createForm.data.description} onChange={e=>createForm.setData("description",e.target.value)} />
            </div>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={createForm.data.is_active} onChange={e=>createForm.setData("is_active",e.target.checked)} className="rounded border-gray-300 text-brand-500"/>
              Active
            </label>
            <button className="btn-primary w-full" disabled={createForm.processing}
              onClick={() => createForm.post("/admin/categories", { onSuccess: () => createForm.reset() })}>
              Create Category
            </button>
          </div>
        </div>

        {/* List */}
        <div className="lg:col-span-2 card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase border-b">
              <tr>{["Name","Products","Status",""].map(h=><th key={h} className="px-5 py-3 text-left font-medium">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map(cat => (
                <tr key={cat.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3">
                    {editing === cat.id ? (
                      <input className="input text-xs py-1.5" value={editForm.data.name} onChange={e=>editForm.setData("name",e.target.value)} />
                    ) : (
                      <span className="font-medium text-gray-900">{cat.name}</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-gray-500">{cat.products_count}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cat.is_active?"bg-green-100 text-green-700":"bg-gray-100 text-gray-500"}`}>
                      {cat.is_active?"Active":"Inactive"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center gap-2 justify-end">
                      {editing === cat.id ? (
                        <>
                          <button className="text-xs btn-primary py-1.5 px-3" onClick={()=>saveEdit(cat)}>Save</button>
                          <button className="text-xs btn-secondary py-1.5 px-3" onClick={()=>setEditing(null)}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <button onClick={()=>startEdit(cat)} className="p-1.5 hover:text-brand-500 text-gray-400 transition"><Pencil size={14}/></button>
                          <button onClick={()=>destroy(cat)} className="p-1.5 hover:text-red-500 text-gray-400 transition"><Trash2 size={14}/></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}