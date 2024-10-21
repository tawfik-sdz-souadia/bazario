import MainLayout from "@/Layouts/MainLayout";
import { Head, useForm } from "@inertiajs/react";
import { User, Lock, Trash2 } from "lucide-react";

export default function ProfileEdit({ user, auth }) {
  const { data, setData, patch, processing, errors } = useForm({
    name:             user.name,
    email:            user.email,
    phone:            user.phone || "",
    current_password: "",
    password:         "",
    password_confirmation: "",
  });

  const submit = (e) => {
    e.preventDefault();
    patch("/profile");
  };

  return (
    <MainLayout auth={auth}>
      <Head title="My Profile" />
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">My Profile</h1>
        <form onSubmit={submit} className="space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 mb-5 flex items-center gap-2"><User size={16}/> Account Details</h2>
            {[
              { label:"Full Name",    key:"name",  type:"text" },
              { label:"Email",        key:"email", type:"email" },
              { label:"Phone",        key:"phone", type:"tel" },
            ].map(({ label, key, type }) => (
              <div key={key} className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                <input className="input" type={type} value={data[key]} onChange={e => setData(key, e.target.value)} />
                {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
              </div>
            ))}
          </div>

          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 mb-5 flex items-center gap-2"><Lock size={16}/> Change Password</h2>
            {[
              { label:"Current Password",  key:"current_password" },
              { label:"New Password",      key:"password" },
              { label:"Confirm Password",  key:"password_confirmation" },
            ].map(({ label, key }) => (
              <div key={key} className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                <input className="input" type="password" value={data[key]} onChange={e => setData(key, e.target.value)} />
                {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
              </div>
            ))}
          </div>

          <button type="submit" className="btn-primary" disabled={processing}>
            {processing ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </MainLayout>
  );
}