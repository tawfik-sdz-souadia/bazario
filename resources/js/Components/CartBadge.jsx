import { usePage, Link } from "@inertiajs/react";
import { ShoppingCart } from "lucide-react";

export default function CartBadge() {
  const { cartCount } = usePage().props;

  return (
    <Link href="/cart" className="relative text-gray-500 hover:text-brand-500 transition">
      <ShoppingCart size={20} />
      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 w-5 h-5 bg-brand-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </Link>
  );
}