import { Star } from "lucide-react";

export default function StarRating({ rating, max = 5, size = 16, interactive = false, onChange }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <button
          key={i}
          type={interactive ? "button" : undefined}
          onClick={interactive && onChange ? () => onChange(i + 1) : undefined}
          className={interactive ? "cursor-pointer" : "cursor-default pointer-events-none"}
        >
          <Star
            size={size}
            className={i < rating ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"}
          />
        </button>
      ))}
    </div>
  );
}