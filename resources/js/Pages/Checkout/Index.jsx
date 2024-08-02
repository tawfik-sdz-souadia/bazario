import MainLayout from "@/Layouts/MainLayout";
import { useForm, Head } from "@inertiajs/react";
import { CreditCard, Truck, Package } from "lucide-react";

export default function CheckoutIndex({ items, subtotal, shipping, tax, total, auth }) {
  const { data, setData, post, processing, errors } = useForm({
    first_name: "", last_name: "", email: auth?.user?.email || "",
    phone: "", address: "", city: "", state: "", zip: "", country: "US",
    payment: "card",
  });

  const submit = (e) => {
    e.preventDefault();
    post("/checkout");
  };

  const paymentOptions = [
    { id: "card",   label: "Credit / Debit Card", icon: CreditCard },
    { id: "paypal", label: "PayPal",               icon: Package },
    { id: "cod",    label: "Cash on Delivery",     icon: Truck },
  ];

  return (
    <MainLayout auth={auth}>
      <Head title="Checkout" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
        <form onSubmit={submit}>
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Form */}
            <div className="flex-1 space-y-6">
              <div className="card p-6">
                <h2 className="font-semibold text-gray-900 mb-5">Shipping Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "First Name", key: "first_name", col: 1 },
                    { label: "Last Name",  key: "last_name",  col: 1 },
                    { label: "Email",      key: "email",      col: 2, type: "email" },
                    { label: "Phone",      key: "phone",      col: 2, type: "tel" },
                    { label: "Address",    key: "address",    col: 2 },
                    { label: "City",       key: "city",       col: 1 },
                    { label: "State",      key: "state",      col: 1 },
                    { label: "ZIP Code",   key: "zip",        col: 1 },
                    { label: "Country",    key: "country",    col: 1 },
                  ].map(({ label, key, col, type = "text" }) => (
                    <div key={key} className={col === 2 ? "sm:col-span-2" : ""}>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                      <input className="input" type={type} value={data[key]} onChange={e => setData(key, e.target.value)} />
                      {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6">
                <h2 className="font-semibold text-gray-900 mb-5">Payment Method</h2>
                <div className="space-y-3">
                  {paymentOptions.map(({ id, label, icon: Icon }) => (
                    <label key={id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition ${data.payment === id ? "border-brand-500 bg-brand-50" : "border-gray-200 hover:border-gray-300"}`}>
                      <input type="radio" name="payment" value={id} checked={data.payment === id} onChange={() => setData("payment", id)} className="text-brand-500" />
                      <Icon size={20} className="text-gray-500" />
                      <span className="font-medium text-sm">{label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="w-full lg:w-80 shrink-0">
              <div className="card p-6 sticky top-20">
                <h2 className="font-semibold text-gray-900 mb-4">Order Summary</h2>
                <div className="space-y-2 text-sm mb-4">
                  {items.map(i => (
                    <div key={i.id} className="flex justify-between text-gray-600">
                      <span className="truncate mr-2">{i.name} Ã—{i.quantity}</span>
                      <span>${(i.price * i.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span>{shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Tax</span><span>${tax.toFixed(2)}</span></div>
                  <div className="border-t pt-2 flex justify-between font-bold text-base"><span>Total</span><span>${total.toFixed(2)}</span></div>
                </div>
                <button type="submit" className="btn-primary w-full mt-6" disabled={processing}>
                  {processing ? "Placing Order..." : `Pay $${total.toFixed(2)}`}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </MainLayout>
  );
}