import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import Footer from "@/components/Footer";
import { ShoppingCart, Check, ArrowLeft, Loader2, Plus, Trash2 } from "lucide-react";

interface MealPlanEntry {
  category_id: string;
  item_name: string;
  recipe_name: string;
}

interface IngredientItem {
  text: string;
  checked: boolean;
}

const ShoppingListPage = () => {
  const { user } = useAuth();
  const [ingredients, setIngredients] = useState<IngredientItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newItemText, setNewItemText] = useState("");

  // TODO: With the new advanced recipe schema (ingredients, recipe_ingredients),
  // we will soon fetch these directly from Supabase instead of localStorage.
  useEffect(() => {
    if (!user) { setLoading(false); return; }
    loadShoppingList();
  }, [user]);

  const getStorageKey = () => `shopping_list_${user?.$id}`;

  const loadShoppingList = async () => {
    if (!user) return;
    setLoading(true);

    try {
      const savedList = localStorage.getItem(getStorageKey());
      if (savedList) {
        setIngredients(JSON.parse(savedList));
        setLoading(false);
        return;
      }
    } catch (e) {
      console.error("Failed to load shopping list", e);
    }

    const plansStr = localStorage.getItem(`meal_plans_${user.$id}`);
    const plans = plansStr ? JSON.parse(plansStr) : [];

    if (!plans || plans.length === 0) {
      setIngredients([]);
      setLoading(false);
      return;
    }

    // Get recipe ingredients from DB
    const recipeNames = [...new Set(plans.map((p: any) => p.recipe_name))];
    const { data: recipes } = await supabase
      .from("recipes")
      .select("name, ingredients")
      .in("name", recipeNames);

    if (!recipes) {
      setIngredients([]);
      setLoading(false);
      return;
    }

    // Combine all ingredients
    const allIngredients: string[] = [];
    for (const plan of plans) {
      const recipe = recipes.find((r) => r.name === plan.recipe_name);
      if (recipe?.ingredients) {
        allIngredients.push(...recipe.ingredients);
      }
    }

    // Deduplicate by normalizing
    const normalized = new Map<string, string>();
    for (const ing of allIngredients) {
      const key = ing.toLowerCase().trim();
      if (!normalized.has(key)) {
        normalized.set(key, ing);
      }
    }

    const sorted = [...normalized.values()].sort((a, b) =>
      a.toLowerCase().localeCompare(b.toLowerCase())
    );

    const initialList = sorted.map((text) => ({ text, checked: false }));
    setIngredients(initialList);
    localStorage.setItem(getStorageKey(), JSON.stringify(initialList));
    setLoading(false);
  };

  const toggleItem = (index: number) => {
    setIngredients((prev) => {
      const newList = prev.map((item, i) =>
        i === index ? { ...item, checked: !item.checked } : item
      );
      localStorage.setItem(getStorageKey(), JSON.stringify(newList));
      return newList;
    });
  };

  const addItem = () => {
    if (!newItemText.trim()) return;
    const newItem = { text: newItemText.trim(), checked: false };
    setIngredients((prev) => {
      const newList = [newItem, ...prev];
      localStorage.setItem(getStorageKey(), JSON.stringify(newList));
      return newList;
    });
    setNewItemText("");
  };

  const deleteItem = (index: number) => {
    setIngredients((prev) => {
      const newList = prev.filter((_, i) => i !== index);
      localStorage.setItem(getStorageKey(), JSON.stringify(newList));
      return newList;
    });
  };

  const checkedCount = ingredients.filter((i) => i.checked).length;

  if (!user) {
    return (
      <div className="w-full font-mono flex items-center justify-center py-32 px-4 h-full">
        <div className="text-center bg-brand-card border-4 border-brand-black p-12 shadow-brutal max-w-md w-full relative">
          <div className="absolute top-0 right-0 bg-red-500 text-black border-l-4 border-b-4 border-black px-2 py-1 font-black text-xs uppercase shadow-brutal-sm">
            ACCESS DENIED
          </div>
          <ShoppingCart className="w-16 h-16 text-brand-muted mx-auto mb-6" />
          <h1 className="font-mono text-3xl font-black text-white mb-3 uppercase tracking-tighter">SHOPPING LIST</h1>
          <p className="text-brand-text mb-8 text-sm uppercase">AUTHENTICATION REQUIRED TO GENERATE SHOPPING LIST FROM MEAL PLAN.</p>
          <Link to="/auth" className="inline-block bg-brand-cyan text-black border-2 border-black px-6 py-3 font-black hover:bg-white transition-colors shadow-brutal-sm uppercase neo-press">LOGIN →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full font-mono pb-24 h-full overflow-y-auto">
      <header className="px-6 pt-12 pb-8 max-w-5xl mx-auto">
        <Link to="/meal-planner" className="inline-flex items-center gap-2 text-black bg-brand-cyan hover:bg-white font-bold transition-colors text-xs mb-6 px-3 py-1.5 border-2 border-black shadow-brutal-sm uppercase neo-press">
            <ArrowLeft className="w-4 h-4" /> RETURN TO PLANNER
          </Link>
          <div className="flex items-center gap-4 mt-2">
            <ShoppingCart className="w-10 h-10 text-brand-cyan" />
            <div>
              <h1 className="font-mono text-3xl font-black text-white tracking-tighter uppercase">SHOPPING LIST</h1>
              <p className="text-brand-text text-sm uppercase font-bold">
                {ingredients.length > 0
                  ? `STATUS: ${checkedCount}/${ingredients.length} BOUGHT`
                  : "AUTO-GENERATED FROM MEAL PLAN"}
              </p>
            </div>
          </div>
      </header>

      <main className="px-6 pb-12 max-w-2xl mx-auto">
        <div className="bg-brand-card border-4 border-brand-black p-6 mb-8 shadow-brutal">
          <h2 className="font-mono text-lg font-black text-white mb-4 uppercase">MANUAL INPUT</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newItemText}
              onChange={(e) => setNewItemText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addItem()}
              placeholder="e.g. MILK, EGGS, BREAD"
              className="flex-1 border-2 border-brand-border bg-brand-surface px-4 py-3 text-xs font-bold text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan transition-colors uppercase"
            />
            <button
              onClick={addItem}
              className="flex items-center justify-center gap-2 bg-brand-lightgreen text-black border-2 border-black px-6 py-3 font-black hover:bg-white transition-colors shadow-brutal-sm neo-press uppercase whitespace-nowrap"
            >
              <Plus className="w-4 h-4" /> ADD
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-brand-cyan animate-spin" />
          </div>
        ) : ingredients.length === 0 ? (
          <div className="text-center py-20 bg-brand-surface border-4 border-brand-black shadow-brutal">
            <ShoppingCart className="w-16 h-16 text-brand-muted mx-auto mb-6 opacity-50" />
            <h2 className="font-mono text-2xl font-black text-white mb-3 uppercase tracking-tighter">EMPTY LIST</h2>
            <p className="text-brand-text mb-6 max-w-sm mx-auto text-sm uppercase">
              ADD ITEMS ABOVE OR AUTO-GENERATE FROM PLANNER.
            </p>
            <Link to="/meal-planner" className="inline-block bg-brand-cyan text-black border-2 border-black px-5 py-2.5 font-black hover:bg-white transition-colors shadow-brutal-sm neo-press text-xs uppercase">
              GO TO MEAL PLANNER →
            </Link>
          </div>
        ) : (
          <div className="bg-brand-surface border-4 border-brand-black shadow-brutal overflow-hidden">
            <ul className="divide-y-2 divide-brand-black">
              {ingredients.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-3 px-5 py-4 hover:bg-brand-card transition-colors"
                >
                  <div 
                    className="flex items-center gap-4 flex-1 cursor-pointer group"
                    onClick={() => toggleItem(i)}
                  >
                    <div
                      className={`w-6 h-6 border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                        item.checked
                          ? "bg-brand-cyan border-black"
                          : "border-brand-border bg-brand-card group-hover:border-brand-cyan"
                      }`}
                    >
                      {item.checked && <Check className="w-4 h-4 text-black font-black" />}
                    </div>
                    <span
                      className={`text-sm font-bold uppercase transition-colors ${
                        item.checked
                          ? "line-through text-brand-muted"
                          : "text-white group-hover:text-brand-cyan"
                      }`}
                    >
                      {item.text}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteItem(i);
                    }}
                    className="text-brand-text hover:text-white p-2 hover:bg-red-500 border-2 border-transparent hover:border-black transition-colors shadow-brutal-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ShoppingListPage;
