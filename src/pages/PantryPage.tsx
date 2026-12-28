import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { ChefHat, Loader2, Plus, Trash2, Refrigerator, AlertTriangle } from "lucide-react";

interface PantryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  expires_on: string | null;
}

const UNITS = ["pcs", "g", "kg", "ml", "l", "cup", "tbsp", "tsp", "pack"];

const daysUntil = (date: string | null) => {
  if (!date) return null;
  const diff = new Date(date + "T00:00:00").getTime() - new Date(new Date().toDateString()).getTime();
  return Math.round(diff / 86_400_000);
};

const PantryPage = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState<PantryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState("pcs");
  const [expiresOn, setExpiresOn] = useState("");
  const [saving, setSaving] = useState(false);

  const getStorageKey = () => `pantry_${user?.id}`;

  const load = async () => {
    if (!user) return;
    try {
      const data = localStorage.getItem(getStorageKey());
      if (data) {
        const parsed = JSON.parse(data);
        parsed.sort((a: PantryItem, b: PantryItem) => {
          if (!a.expires_on) return 1;
          if (!b.expires_on) return -1;
          return a.expires_on.localeCompare(b.expires_on);
        });
        setItems(parsed);
      } else {
        setItems([]);
      }
    } catch (e) {
      console.error("Failed to load pantry from localStorage", e);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user) load();
  }, [user]);

  if (authLoading) {
      <div className="w-full font-mono flex items-center justify-center py-32 px-4 h-full">
        <Loader2 className="w-8 h-8 text-brand-cyan animate-spin" />
      </div>
  }
  if (!user) return <Navigate to="/auth" replace />;

  const addItem = async () => {
    if (!name.trim()) return toast.error("Enter an ingredient name.");
    setSaving(true);
    
    const newItem: PantryItem = {
      id: Date.now().toString(),
      name: name.trim(),
      quantity: Number(quantity) || 1,
      unit,
      expires_on: expiresOn || null,
    };
    
    const newItems = [...items, newItem];
    setItems(newItems);
    localStorage.setItem(getStorageKey(), JSON.stringify(newItems));
    
    setSaving(false);
    setName("");
    setQuantity("1");
    setExpiresOn("");
    toast.success("Added to your pantry");
    load();
  };

  const removeItem = async (id: string) => {
    const newItems = items.filter((i) => i.id !== id);
    setItems(newItems);
    localStorage.setItem(getStorageKey(), JSON.stringify(newItems));
  };

  const cookWithPantry = () => {
    if (!items.length) return toast.error("Add some ingredients first.");
    const fresh = items.filter((i) => {
      const d = daysUntil(i.expires_on);
      return d === null || d >= 0;
    });
    const list = (fresh.length ? fresh : items)
      .map((i) => `${i.name} (${i.quantity} ${i.unit})`)
      .join(", ");
    navigate(`/?pantry=${encodeURIComponent(list)}#what-can-i-cook`);
  };

  const expiringSoon = items.filter((i) => {
    const d = daysUntil(i.expires_on);
    return d !== null && d <= 3;
  });

  return (
    <div className="w-full font-mono pb-24 h-full overflow-y-auto">
      <header className="container mx-auto px-6 pt-12 pb-8 max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-black bg-brand-cyan hover:bg-white font-bold transition-colors text-xs mb-6 px-3 py-1.5 border-2 border-black shadow-brutal-sm uppercase neo-press">
          <ChefHat className="w-4 h-4" /> RETURN HOME
        </Link>
        <h1 className="font-mono text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">PANTRY</h1>
        <p className="text-brand-text mt-2 max-w-2xl text-sm">
          TRACK YOUR INGREDIENTS. SYNC WITH "WHAT CAN I COOK?" FOR BEST RESULTS.
        </p>
      </header>

      <section className="container mx-auto px-6 pb-8 max-w-4xl">
        <div className="bg-brand-card border-4 border-brand-black p-6 md:p-8 shadow-brutal">
          <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr_1.2fr_auto] gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addItem()}
              placeholder="INGREDIENT NAME"
              className="border-2 border-brand-border bg-brand-surface px-4 py-3 text-xs text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan transition-colors uppercase font-bold"
            />
            <input
              type="number"
              min={0}
              step="0.1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="border-2 border-brand-border bg-brand-surface px-4 py-3 text-xs text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan transition-colors font-bold"
              aria-label="Quantity"
            />
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="border-2 border-brand-border bg-brand-surface px-4 py-3 text-xs text-brand-text focus:outline-none focus:border-brand-cyan transition-colors uppercase font-bold"
              aria-label="Unit"
            >
              {UNITS.map((u) => (
                <option key={u} value={u} className="bg-brand-card">
                  {u}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={expiresOn}
              onChange={(e) => setExpiresOn(e.target.value)}
              className="border-2 border-brand-border bg-brand-surface px-4 py-3 text-xs text-brand-text focus:outline-none focus:border-brand-cyan transition-colors [color-scheme:dark] font-bold uppercase"
              aria-label="Expiry date"
            />
            <button
              onClick={addItem}
              disabled={saving}
              className="flex items-center justify-center gap-2 bg-brand-lightgreen border-2 border-black px-6 py-3 text-xs font-black text-black hover:bg-white disabled:opacity-50 transition-colors uppercase shadow-brutal-sm neo-press whitespace-nowrap"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              SAVE
            </button>
          </div>

          {expiringSoon.length > 0 && (
            <p className="flex items-center gap-2 text-xs font-bold text-red-500 mt-4 bg-brand-surface p-3 border-2 border-red-500 shadow-brutal-sm uppercase">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              {expiringSoon.length} ITEM{expiringSoon.length > 1 ? "S" : ""} NEARING EXPIRATION. USE SOON.
            </p>
          )}

          <button
            onClick={cookWithPantry}
            className="mt-6 inline-flex items-center gap-2 bg-brand-surface text-brand-text border-2 border-brand-border px-5 py-2.5 text-xs font-black uppercase hover:border-brand-cyan hover:text-brand-cyan transition-colors w-full sm:w-auto justify-center shadow-brutal-sm neo-press"
          >
            <Refrigerator className="w-4 h-4" /> WHAT CAN I COOK?
          </button>
        </div>
      </section>

      <section className="container mx-auto px-6 pb-20 max-w-4xl">
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 text-brand-cyan animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="bg-brand-surface border-4 border-brand-black p-8 text-center shadow-brutal">
            <Refrigerator className="w-12 h-12 text-brand-muted mx-auto mb-4 opacity-50" />
            <p className="text-brand-text font-bold text-xs uppercase">NO ITEMS IN PANTRY. ADD SOME ABOVE.</p>
          </div>
        ) : (
          <div className="bg-brand-surface border-4 border-brand-black shadow-brutal overflow-hidden">
            <ul className="divide-y-2 divide-brand-black">
              {items.map((item) => {
                const d = daysUntil(item.expires_on);
                return (
                  <li key={item.id} className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-brand-card transition-colors">
                    <div>
                      <p className="text-sm font-black text-white uppercase">{item.name}</p>
                      <p className="text-xs text-brand-muted mt-1 font-bold uppercase">
                        {item.quantity} {item.unit}
                        {item.expires_on && (
                          <span className={d !== null && d < 0 ? "text-red-500 font-black" : d !== null && d <= 3 ? "text-red-500 font-black" : "text-brand-muted font-bold"}>
                            {" "}· {d !== null && d < 0 ? "EXPIRED" : `EXPIRES ${item.expires_on}`}
                          </span>
                        )}
                      </p>
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)} 
                      aria-label={`Remove ${item.name}`}
                      className="p-2 text-brand-text hover:text-white hover:bg-red-500 border-2 border-transparent hover:border-black transition-colors shadow-brutal-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
};

export default PantryPage;
