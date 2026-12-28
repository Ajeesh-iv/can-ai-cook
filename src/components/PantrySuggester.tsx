import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Refrigerator, Loader2, Clock, Users, X } from "lucide-react";
import { toast } from "sonner";
import StepReader from "@/components/StepReader";
import NutritionBadge from "@/components/NutritionBadge";

interface Dish {
  name: string;
  servings: string;
  prep_time: string;
  cook_time: string;
  ingredients: string[];
  steps: string[];
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

const PantrySuggester = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [input, setInput] = useState("");
  const [items, setItems] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loadingPantry, setLoadingPantry] = useState(false);

  useEffect(() => {
    const fromPantry = searchParams.get("pantry");
    if (!fromPantry) return;
    const list = fromPantry.split(",").map((i) => i.trim().toLowerCase()).filter(Boolean);
    if (list.length) setItems(list);
    document.getElementById("what-can-i-cook")?.scrollIntoView({ behavior: "smooth" });
  }, [searchParams]);

  const loadPantry = async () => {
    if (!user) return;
    setLoadingPantry(true);
    const { data, error } = await supabase
      .from("pantry_items")
      .select("name, quantity, unit, expires_on");
    setLoadingPantry(false);
    if (error) return toast.error("Could not load your pantry");
    const today = new Date().toISOString().slice(0, 10);
    const fresh = (data || []).filter((i) => !i.expires_on || i.expires_on >= today);
    const list = (fresh.length ? fresh : data || []).map(
      (i) => `${i.name} (${Number(i.quantity)} ${i.unit})`.toLowerCase()
    );
    if (!list.length) return toast.error("Your pantry is empty — add ingredients first.");
    setItems(list);
    toast.success(`Loaded ${list.length} pantry ingredient${list.length > 1 ? "s" : ""}`);
  };

  const addItem = () => {
    const value = input.trim();
    if (!value) return;
    if (!items.includes(value.toLowerCase())) setItems([...items, value.toLowerCase()]);
    setInput("");
  };

  const suggest = async () => {
    const list = items.length ? items : input.split(",").map((i) => i.trim()).filter(Boolean);
    if (list.length === 0) {
      toast.error("Add at least one ingredient you have.");
      return;
    }
    setItems(list);
    setInput("");
    setLoading(true);
    setDishes([]);
    try {
      const { data, error } = await supabase.functions.invoke("suggest-dish", {
        body: { ingredients: list, count: 10 },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      const result: Dish[] = data?.dishes || [];
      if (!result.length) toast.error("No dishes found. Try adding another ingredient.");
      setDishes(result);
    } catch (e: any) {
      toast.error("Could not suggest a dish", { description: e?.message || "Please try again." });
    }
    setLoading(false);
  };

  return (
    <section id="what-can-i-cook" className="w-full px-4 py-12">
      <div className="max-w-3xl mx-auto glass-panel rounded-3xl p-6 md:p-10">
        <div className="flex items-center gap-4 mb-4">
          <Refrigerator className="w-8 h-8 text-sky-400 drop-shadow-md" />
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight drop-shadow-sm">What Can I Cook?</h2>
        </div>
        <p className="text-zinc-300 mb-8 leading-relaxed">
          Tell us what's in your kitchen — e.g. carrot, egg, milk, bread — and AI will suggest dishes you can
          make using only those ingredients, with steps and voice reading.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addItem();
              }
            }}
            placeholder="Type an ingredient and press Enter"
            className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-all"
          />
          <button
            onClick={suggest}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30 px-6 py-3 text-sm font-bold hover:bg-sky-500/30 transition-colors disabled:opacity-50 whitespace-nowrap"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Refrigerator className="w-4 h-4" />}
            {loading ? "Thinking..." : "Suggest dishes"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 mt-6">
          {user ? (
            <button
              onClick={loadPantry}
              disabled={loadingPantry}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition-all disabled:opacity-50"
            >
              {loadingPantry ? <Loader2 className="w-4 h-4 animate-spin" /> : <Refrigerator className="w-4 h-4" />}
              Use my pantry
            </button>
          ) : null}
          <Link to="/pantry" className="text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors">
            Manage pantry (quantities &amp; expiry dates)
          </Link>
        </div>

        {items.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-6 p-4 glass-panel border border-white/5 rounded-2xl">
            {items.map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 bg-white/10 text-white font-medium text-sm px-3 py-1.5 rounded-full border border-white/10"
              >
                {item}
                <button onClick={() => setItems(items.filter((i) => i !== item))} aria-label={`Remove ${item}`} className="p-0.5 hover:bg-red-500/20 rounded-full transition-colors text-zinc-400 hover:text-red-400">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="space-y-6 mt-10">
          {dishes.map((dish, idx) => (
            <article key={idx} className="glass-card-subtle rounded-3xl p-6 sm:p-8 transition-all hover:bg-white/5 border border-white/10">
              <h3 className="font-display text-2xl font-bold text-white mb-3 drop-shadow-sm">{dish.name}</h3>
              <div className="flex flex-wrap gap-4 text-sm text-zinc-400 mb-6 font-medium">
                <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
                  <Users className="w-4 h-4 text-sky-400" /> {dish.servings} servings
                </span>
                <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
                  <Clock className="w-4 h-4 text-sky-400" /> Prep {dish.prep_time}
                </span>
                <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
                  <Clock className="w-4 h-4 text-sky-400" /> Cook {dish.cook_time}
                </span>
              </div>
              {typeof dish.calories === "number" && (
                <div className="mb-6">
                  <NutritionBadge
                    nutrition={{
                      calories: dish.calories,
                      protein: dish.protein,
                      carbs: dish.carbs,
                      fat: dish.fat,
                    }}
                  />
                </div>
              )}
              
              <div className="grid sm:grid-cols-2 gap-8 mb-6">
                <div>
                  <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4 drop-shadow-sm">Ingredients</h4>
                  <ul className="text-sm text-zinc-300 space-y-2">
                    {dish.ingredients?.map((ing, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 flex-shrink-0" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4 drop-shadow-sm">Steps</h4>
                  <ol className="text-sm text-zinc-300 space-y-3">
                    {dish.steps?.map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-sky-400/20 text-sky-400 font-bold text-xs flex-shrink-0">{i+1}</span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              
              {dish.steps?.length > 0 && (
                <div className="mt-6 pt-6 border-t border-white/10 flex justify-end">
                  <div className="glass-panel px-4 py-2 rounded-xl">
                    <StepReader steps={dish.steps} recipeName={dish.name} />
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PantrySuggester;
