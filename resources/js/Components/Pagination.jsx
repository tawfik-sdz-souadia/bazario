import { router } from "@inertiajs/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ links, meta }) {
  if (!links || links.length <= 3) return null;

  return (
    <nav className="flex items-center justify-between mt-8 px-1" aria-label="Pagination">
      <p className="text-sm text-gray-500">
        Showing <span className="font-medium">{meta?.from}</span>â€“<span className="font-medium">{meta?.to}</span> of{" "}
        <span className="font-medium">{meta?.total}</span> results
      </p>
      <div className="flex items-center gap-1">
        {links.map((link, i) => {
          const isFirst = i === 0;
          const isLast  = i === links.length - 1;
          if (isFirst || isLast) {
            return (
              <button key={i} disabled={!link.url}
                onClick={() => link.url && router.get(link.url)}
                className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40 transition"
              >
                {isFirst ? <ChevronLeft size={16}/> : <ChevronRight size={16}/>}
              </button>
            );
          }
          return (
            <button key={i} disabled={!link.url}
              onClick={() => link.url && router.get(link.url)}
              className={`w-9 h-9 rounded-lg text-sm font-medium transition ${link.active ? "bg-brand-500 text-white border-brand-500" : "border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40"}`}
              dangerouslySetInnerHTML={{ __html: link.label }}
            />
          );
        })}
      </div>
    </nav>
  );
}