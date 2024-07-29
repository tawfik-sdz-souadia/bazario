import { useForm, Link, Head } from "@inertiajs/react";

export default function Login() {
  const { data, setData, post, processing, errors } = useForm({
    email: "", password: "", remember: false,
  });

  const submit = (e) => {
    e.preventDefault();
    post("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4">
      <Head title="Sign In" />
      <Link href="/" className="font-display text-3xl font-bold text-brand-500 mb-8">Bazario</Link>
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Sign in to your account</h1>
        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
            <input className="input" type="email" value={data.email} onChange={e => setData("email", e.target.value)} required autoFocus />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
            <input className="input" type="password" value={data.password} onChange={e => setData("password", e.target.value)} required />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" checked={data.remember} onChange={e => setData("remember", e.target.checked)} className="rounded border-gray-300 text-brand-500" />
              Remember me
            </label>
            <Link href="/forgot-password" className="text-sm text-brand-500 hover:underline">Forgot password?</Link>
          </div>
          <button type="submit" className="btn-primary w-full" disabled={processing}>
            {processing ? "Signing in..." : "Sign In"}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          No account? <Link href="/register" className="text-brand-500 font-medium hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}