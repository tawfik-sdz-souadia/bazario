import { useForm, Link, Head } from "@inertiajs/react";

export default function Register() {
  const { data, setData, post, processing, errors } = useForm({
    name: "", email: "", password: "", password_confirmation: "",
  });

  const submit = (e) => {
    e.preventDefault();
    post("/register");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4">
      <Head title="Create Account" />
      <Link href="/" className="font-display text-3xl font-bold text-brand-500 mb-8">Bazario</Link>
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Create your account</h1>
        <form onSubmit={submit} className="space-y-5">
          {[
            { label: "Full Name", key: "name",  type: "text" },
            { label: "Email",     key: "email", type: "email" },
            { label: "Password",  key: "password", type: "password" },
            { label: "Confirm Password", key: "password_confirmation", type: "password" },
          ].map(({ label, key, type }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
              <input className="input" type={type} value={data[key]} onChange={e => setData(key, e.target.value)} required />
              {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
            </div>
          ))}
          <button type="submit" className="btn-primary w-full" disabled={processing}>
            {processing ? "Creating account..." : "Create Account"}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account? <Link href="/login" className="text-brand-500 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}