import { usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { CheckCircle, XCircle, X } from "lucide-react";

export default function FlashMessage() {
  const { flash } = usePage().props;
  const [visible, setVisible] = useState(false);
  const [msg, setMsg] = useState({ type: null, text: null });

  useEffect(() => {
    if (flash.success || flash.error) {
      setMsg({ type: flash.success ? "success" : "error", text: flash.success || flash.error });
      setVisible(true);
      const t = setTimeout(() => setVisible(false), 4000);
      return () => clearTimeout(t);
    }
  }, [flash]);

  if (!visible || !msg.text) return null;

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all ${msg.type === "success" ? "bg-green-50 text-green-800 border border-green-200" : "bg-red-50 text-red-800 border border-red-200"}`}>
      {msg.type === "success" ? <CheckCircle size={16} className="text-green-500"/> : <XCircle size={16} className="text-red-500"/>}
      {msg.text}
      <button onClick={() => setVisible(false)} className="ml-2 text-gray-400 hover:text-gray-600"><X size={14}/></button>
    </div>
  );
}