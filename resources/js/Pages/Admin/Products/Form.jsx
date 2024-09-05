import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm, Link } from "@inertiajs/react";
import { ChevronLeft } from "lucide-react";

export default function ProductForm({ product, categories }) {
  const isEdit = !!product;
  const { data, setData, post, put, processing, errors } = useForm({
    category_id:       product?.category_id || "",
    name:              product?.name || "",
    short_description: product?.short_description || "",
    description:       product?.description || "",
    price:             product?.price || "",
    compare_price:     product?.compare_price || "",
    stock:             product?.stock || 0,
    sku:               product?.sku || "",
    weight:            product?.weight || "",
    is_active:         product?.is_active ?? true,
    is_featured:       product?.is_featured ?? false,
  });

  const submit = (e) => {
    e.preventDefault();
    isEdit ? put(`/admin/products/${product.id}`) : post("/admin/products");
  };

  const Field = ({ label, name, type = "text", ...props }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      <input className="input" type={type} value={data[name]} onChange={e => setData(name, e.target.value)} {...props} />
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <AdminLayout title={isEdit ? "Edit Product" : "Add Product"}>
      <Head title={isEdit ? "Edit Product" : "Add Product"} />
      <Link href="/admin/products" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-500 mb-6 transition">
        <ChevronLeft size={16} /> Back to Products
      </Link>
      <form onSubmit={submit}>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-5">
            <div className="card p-6 space-y-5">
              <Field label="Product Name" name="name" required />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                <select className="input" value={data.category_id} onChange={e => setData("category_id", e.target.value)} required>
                  <option value="">Select category...</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                {errors.category_id && <p className="text-red-500 text-xs mt-1">{errors.category_id}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Short Description</label>
                <textarea className="input" rows={2} value={data.short_description} onChange={e => setData("short_description", e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea className="input" rows={6} value={data.description} onChange={e => setData("description", e.target.value)} />
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="card p-6 space-y-4">
              <h3 className="font-semibold text-gray-900 text-sm">Pricing & Inventory</h3>
              <Field label="Price ($)" name="price" type="number" step="0.01" min="0" required />
              <Field label="Compare Price ($)" name="compare_price" type="number" step="0.01" min="0" />
              <Field label="Stock" name="stock" type="number" min="0" required />
              <Field label="SKU" name="sku" />
              <Field label="Weight (kg)" name="weight" type="number" step="0.01" min="0" />
            </div>

            <div className="card p-6 space-y-4">
              <h3 className="font-semibold text-gray-900 text-sm">Status</h3>
              {[
                { label: "Active (visible on store)", key: "is_active" },
                { label: "Featured product",          key: "is_featured" },
              ].map(({ label, key }) => (
                <label key={key} className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300 text-brand-500" checked={data[key]} onChange={e => setData(key, e.target.checked)} />
                  <span className="text-sm text-gray-700">{label}</span>
                </label>
              ))}
            </div>

            <button type="submit" className="btn-primary w-full" disabled={processing}>
              {processing ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
            </button>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}