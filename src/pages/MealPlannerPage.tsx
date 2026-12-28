import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useRecipesApi, type DbCategory, type DbFoodItem, type DbRecipe } from "@/hooks/useRecipesApi";
import Footer from "@/components/Footer";
import { Calendar, Plus, Trash2, ArrowLeft, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MEAL_TYPES = ["breakfast", "lunch", "dinner", "snack"] as const;

interface MealPlanEntry {
  id: string;
  day_of_week: number;
  meal_type: string;
  category_id: string;
  item_name: string;
  recipe_name: string;
}

const MealPlannerPage = () => {
  const { user } = useAuth();
  const { getCategories, getFoodItems, getRecipes, searchRecipes } = useRecipesApi();
  const [plans, setPlans] = useState<MealPlanEntry[]>([]);
  const [showAdd, setShowAdd] = useState<{ day: number; meal: string } | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<DbRecipe[]>([]);
  const [categories, setCategories] = useState<DbCategory[]>([]);
  const [foodItems, setFoodItems] = useState<DbFoodItem[]>([]);
  const [recipes, setRecipes] = useState<DbRecipe[]>([]);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    if (user) loadPlans();
  }, [user]);

  useEffect(() => {
    if (selectedCategory) {
      getFoodItems(selectedCategory).then(setFoodItems).catch(console.error);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedCategory && selectedItem) {
      getRecipes(selectedCategory, selectedItem, 1, 100).then(r => setRecipes(r.recipes)).catch(console.error);
    }
  }, [selectedItem]);

  useEffect(() => {
    if (searchQuery.length > 2) {
      const delayDebounceFn = setTimeout(() => {
        searchRecipes(searchQuery).then(setSearchResults).catch(console.error);
      }, 300);
      return () => clearTimeout(delayDebounceFn);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery, searchRecipes]);

  const getStorageKey = () => `meal_plans_${user?.id}`;

  const loadPlans = async () => {
    if (!user) return;
    try {
      const data = localStorage.getItem(getStorageKey());
      if (data) {
        setPlans(JSON.parse(data));
      }
    } catch (e) {
      console.error("Failed to load plans from localStorage", e);
    }
  };

  const addMeal = async () => {
    if (!user || !showAdd || !selectedRecipe) return;
    
    const newEntry: MealPlanEntry = {
      id: Date.now().toString(),
      day_of_week: showAdd.day,
      meal_type: showAdd.meal,
      category_id: selectedCategory,
      item_name: selectedItem,
      recipe_name: selectedRecipe,
    };
    
    const newPlans = [...plans, newEntry];
    setPlans(newPlans);
    localStorage.setItem(getStorageKey(), JSON.stringify(newPlans));
    
    setShowAdd(null);
    setSelectedCategory("");
    setSelectedItem("");
    setSelectedRecipe("");
    setSearchQuery("");
    setSearchResults([]);
    toast.success("Meal added!");
  };

  const removeMeal = async (id: string) => {
    const newPlans = plans.filter((p) => p.id !== id);
    setPlans(newPlans);
    localStorage.setItem(getStorageKey(), JSON.stringify(newPlans));
    toast.success("Meal removed");
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-brand-surface font-mono flex items-center justify-center">
        <div className="text-center bg-brand-card border-4 border-brand-black p-12 shadow-brutal relative max-w-md w-full mx-4">
          <div className="absolute top-0 right-0 bg-red-500 text-black border-l-4 border-b-4 border-black px-2 py-1 font-black text-xs uppercase shadow-brutal-sm">
            ACCESS DENIED
          </div>
          <Calendar className="w-16 h-16 text-brand-muted mx-auto mb-4 opacity-50" />
          <h1 className="font-mono text-2xl font-black text-white mb-2 uppercase tracking-tighter">MEAL PLANNER</h1>
          <p className="text-brand-text mb-6 text-sm uppercase">AUTHENTICATION REQUIRED TO PLAN WEEKLY MEALS.</p>
          <Link to="/auth" className="inline-block bg-brand-cyan text-black border-2 border-black px-6 py-3 font-black uppercase hover:bg-white transition-colors shadow-brutal-sm neo-press text-xs">LOGIN →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full font-mono pb-24 h-full overflow-y-auto">
      <header className="px-6 pt-12 pb-8 max-w-5xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-black bg-brand-cyan hover:bg-white font-black transition-colors text-xs mb-6 px-3 py-1.5 border-2 border-black shadow-brutal-sm uppercase neo-press">
          <ArrowLeft className="w-4 h-4" /> RETURN HOME
        </Link>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Calendar className="w-10 h-10 text-brand-cyan" />
            <div>
              <h1 className="font-mono text-3xl font-black text-white tracking-tighter uppercase">MEAL PLANNER</h1>
              <p className="text-brand-text text-sm uppercase font-bold">PLAN WEEKLY MEALS FROM SAVED RECIPES</p>
            </div>
          </div>
          <Link
            to="/shopping-list"
            className="flex items-center gap-2 bg-brand-lightgreen text-black border-2 border-black px-6 py-3 font-black uppercase hover:bg-white transition-colors shadow-brutal-sm neo-press text-xs w-fit whitespace-nowrap"
          >
            <ShoppingCart className="w-4 h-4" /> SHOPPING LIST
          </Link>
        </div>
      </header>

      <main className="px-6 pb-12 max-w-5xl mx-auto">
        <div className="grid gap-6">
          {DAYS.map((day, dayIndex) => (
            <div key={day} className="bg-brand-surface border-4 border-brand-black shadow-brutal overflow-hidden transition-all">
              <div className="p-4 bg-brand-card border-b-4 border-brand-black">
                <h2 className="font-mono text-xl font-black text-white tracking-tighter uppercase">{day}</h2>
              </div>
              <div className="p-4 sm:p-6 space-y-4">
                {MEAL_TYPES.map((meal) => {
                  const entries = plans.filter(
                    (p) => p.day_of_week === dayIndex && p.meal_type === meal
                  );
                  return (
                    <div key={meal} className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
                      <span className="text-xs font-black uppercase tracking-tighter text-brand-cyan w-24 pt-1.5 flex-shrink-0">
                        {meal}
                      </span>
                      <div className="flex-1 space-y-2">
                        {entries.map((entry) => {
                          const cat = categories.find((c) => c.id === entry.category_id);
                          return (
                            <div
                              key={entry.id}
                              className="flex items-center justify-between bg-brand-card border-2 border-brand-black px-4 py-3 text-xs transition-colors hover:bg-brand-black"
                            >
                              <span className="flex items-center gap-3">
                                <span className="text-lg">{cat?.emoji}</span>
                                <span className="text-white font-bold uppercase">{entry.recipe_name}</span>
                                <span className="text-brand-muted hidden sm:inline uppercase font-bold">({entry.item_name})</span>
                              </span>
                              <button
                                onClick={() => removeMeal(entry.id)}
                                className="text-brand-text hover:text-white transition-colors p-2 border-2 border-transparent hover:border-black hover:bg-red-500 shadow-brutal-sm"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          );
                        })}
                        {showAdd?.day === dayIndex && showAdd?.meal === meal ? (
                          <div className="bg-brand-card border-4 border-brand-black p-4 sm:p-5 space-y-3 shadow-brutal">
                            <div className="text-xs font-black text-white bg-brand-black inline-block px-2 py-1 uppercase mb-2 tracking-tighter">BROWSE CATEGORY</div>
                            <select
                              value={selectedCategory}
                              onChange={(e) => {
                                setSelectedCategory(e.target.value);
                                setSelectedItem("");
                                setSelectedRecipe("");
                              }}
                              className="w-full border-2 border-brand-border bg-brand-surface px-4 py-2.5 text-xs font-bold text-brand-text mb-3 focus:outline-none focus:border-brand-cyan [&>option]:bg-brand-card uppercase"
                            >
                              <option value="">SELECT CATEGORY</option>
                              {categories.map((c) => (
                                <option key={c.id} value={c.id}>
                                  {c.emoji} {c.title}
                                </option>
                              ))}
                            </select>
                            
                            {selectedCategory && (
                              <>
                                <input
                                  list={`itemsList-${dayIndex}-${meal}`}
                                  value={selectedItem}
                                  onChange={(e) => {
                                    setSelectedItem(e.target.value);
                                    setSelectedRecipe("");
                                  }}
                                  placeholder="SEARCH ITEM..."
                                  className="w-full border-2 border-brand-border bg-brand-surface px-4 py-2.5 text-xs font-bold text-brand-text mb-3 focus:outline-none focus:border-brand-cyan placeholder:text-brand-muted uppercase"
                                />
                                <datalist id={`itemsList-${dayIndex}-${meal}`}>
                                  {Array.from(new Map(foodItems.map(i => [i.name.trim().toLowerCase(), i.name.trim()])).values()).map((name) => (
                                    <option key={name} value={name} />
                                  ))}
                                </datalist>
                              </>
                            )}
                            
                            {selectedItem && (
                              <>
                                <input
                                  list={`recipesList-${dayIndex}-${meal}`}
                                  value={selectedRecipe}
                                  onChange={(e) => setSelectedRecipe(e.target.value)}
                                  placeholder="SEARCH RECIPE..."
                                  className="w-full border-2 border-brand-border bg-brand-surface px-4 py-2.5 text-xs font-bold text-brand-text mb-3 focus:outline-none focus:border-brand-cyan placeholder:text-brand-muted uppercase"
                                />
                                <datalist id={`recipesList-${dayIndex}-${meal}`}>
                                  {Array.from(new Map(recipes.map(r => [r.name.trim().toLowerCase(), r.name.trim()])).values()).map((name) => (
                                    <option key={name} value={name} />
                                  ))}
                                </datalist>
                              </>
                            )}
                            
                            <div className="flex gap-3 mt-4">
                              <button
                                onClick={addMeal}
                                disabled={!selectedRecipe}
                                className="px-5 py-2.5 bg-brand-lightgreen text-black border-2 border-black font-black text-xs uppercase hover:bg-white transition-colors disabled:opacity-50 shadow-brutal-sm neo-press"
                              >
                                ADD MEAL
                              </button>
                              <button
                                onClick={() => {
                                  setShowAdd(null);
                                  setSearchQuery("");
                                  setSelectedCategory("");
                                  setSelectedItem("");
                                  setSelectedRecipe("");
                                }}
                                className="px-5 py-2.5 bg-brand-surface text-brand-text font-black uppercase border-2 border-brand-border hover:bg-brand-black hover:border-black hover:text-white transition-colors text-xs shadow-brutal-sm neo-press"
                              >
                                CANCEL
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => setShowAdd({ day: dayIndex, meal })}
                            className="flex items-center gap-2 text-xs font-black uppercase text-brand-cyan hover:text-white bg-transparent border-2 border-transparent hover:border-brand-cyan hover:bg-brand-black px-3 py-1.5 transition-colors shadow-none hover:shadow-brutal-sm"
                          >
                            <Plus className="w-4 h-4" /> ADD ENTRY
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MealPlannerPage;
