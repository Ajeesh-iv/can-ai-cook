import { useParams, Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import Footer from "@/components/Footer";
import StepReader from "@/components/StepReader";
import NutritionBadge from "@/components/NutritionBadge";
import FavoriteButton from "@/components/FavoriteButton";
import PrintRecipe from "@/components/PrintRecipe";
import { Clock, Users, ChefHat, Loader2, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useFavorites } from "@/hooks/useFavorites";
import { useRecipesApi, type DbCategory, type DbFoodItem, type DbRecipe } from "@/hooks/useRecipesApi";
import type { Recipe, NutritionInfo } from "@/data/foodData";

const dbRecipeToRecipe = (r: DbRecipe): Recipe => ({
  name: r.name,
  servings: r.servings,
  prepTime: r.prep_time,
  cookTime: r.cook_time,
  ingredients: r.ingredients,
  steps: r.steps,
  nutrition: r.calories != null ? {
    calories: r.calories,
    protein: r.protein ?? 0,
    carbs: r.carbs ?? 0,
    fat: r.fat ?? 0,
  } : undefined,
});

const CategoryPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const highlightItem = searchParams.get("item");
  const highlightRef = useRef<HTMLElement | null>(null);
  const { toggleFavorite, isFavorite } = useFavorites();
  const { getCategories, getFoodItems, getRecipes, generateRecipes, loading } = useRecipesApi();

  const [category, setCategory] = useState<DbCategory | null>(null);
  const [foodItems, setFoodItems] = useState<DbFoodItem[]>([]);
  const [recipesByItem, setRecipesByItem] = useState<Record<string, DbRecipe[]>>({});
  const [expandedRecipes, setExpandedRecipes] = useState<Record<string, boolean>>({});
  const [page, setPage] = useState(1);
  const [totalRecipes, setTotalRecipes] = useState(0);
  const [pageLoading, setPageLoading] = useState(true);
  const [generating, setGenerating] = useState<string | null>(null);
  const perPage = 50;

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setPageLoading(true);
      try {
        const cats = await getCategories();
        const cat = cats.find((c) => c.id === id);
        if (!cat) { setPageLoading(false); return; }
        setCategory(cat);

        const items = await getFoodItems(id);
        setFoodItems(items);

        const result = await getRecipes(id, undefined, page, perPage);
        const grouped: Record<string, DbRecipe[]> = {};
        for (const r of result.recipes) {
          if (!grouped[r.item_name]) grouped[r.item_name] = [];
          grouped[r.item_name].push(r);
        }
        setRecipesByItem(grouped);
        setTotalRecipes(result.total);
      } catch (e: any) {
        console.error("Failed to load category", e);
        toast.error("Failed to load category data", { description: e?.message });
      }
      setPageLoading(false);
    };
    load();
  }, [id, page]);

  // Auto-expand and scroll to highlighted item from Quick Generate
  useEffect(() => {
    if (!highlightItem || pageLoading) return;
    const recipes = recipesByItem[highlightItem];
    if (recipes?.length) {
      const expanded: Record<string, boolean> = {};
      recipes.forEach((r) => { expanded[`${highlightItem}-${r.id}`] = true; });
      setExpandedRecipes((prev) => ({ ...prev, ...expanded }));
    }
    setTimeout(() => {
      highlightRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, [highlightItem, pageLoading, recipesByItem]);

  const toggleRecipe = (key: string) => {
    setExpandedRecipes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleGenerate = async (itemName: string) => {
    if (!id || generating) return;
    setGenerating(itemName);
    try {
      await generateRecipes(id, itemName, 10);
      toast.success(`New ${itemName} recipes generated!`);
      // Reload recipes
      const result = await getRecipes(id, undefined, page, perPage);
      const grouped: Record<string, DbRecipe[]> = {};
      for (const r of result.recipes) {
        if (!grouped[r.item_name]) grouped[r.item_name] = [];
        grouped[r.item_name].push(r);
      }
      setRecipesByItem(grouped);
      setTotalRecipes(result.total);
    } catch (e: any) {
      console.error("Failed to generate recipes", e);
      toast.error("Failed to generate recipes", { description: e?.message || "Please try again later." });
    }
    setGenerating(null);
  };

  const totalPages = Math.ceil(totalRecipes / perPage);

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center font-body">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center font-body">
        <div className="text-center">
          <p className="text-6xl mb-4">🔍</p>
          <h1 className="font-display text-2xl mb-2">Category not found</h1>
          <Link to="/" className="text-primary hover:underline">← Back home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full font-mono pb-24 h-full overflow-y-auto">
      <header className="bg-brand-card border-4 border-brand-black p-8 mb-8 mx-4 mt-4 shadow-brutal relative">
        <div className="absolute top-0 right-0 bg-brand-lightgreen text-black border-l-4 border-b-4 border-brand-black px-4 py-1 font-black text-sm uppercase">
          RECIPES
        </div>
        <div className="flex flex-col gap-4">
          <Link to="/" className="text-sm font-bold text-brand-text hover:text-brand-cyan transition-colors inline-block w-fit uppercase">
            ← RETURN TO HOME
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-5xl">{category.emoji}</span>
            <div>
              <h1 className="font-mono text-3xl md:text-4xl font-black text-white tracking-tighter uppercase">{category.title}</h1>
              <p className="text-brand-muted mt-1 text-sm uppercase">{category.description}</p>
              <p className="text-xs text-black font-bold mt-2 bg-brand-cyan w-fit px-3 py-1 uppercase shadow-brutal-sm">
                {totalRecipes} RECIPES • {foodItems.length} ITEMS
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 pb-12">
        <div className="space-y-8">
          {Array.from(new Set([...foodItems.map(f => f.name), ...Object.keys(recipesByItem)])).map((itemName) => {
            const item = foodItems.find(f => f.name === itemName) || {
              id: itemName,
              name: itemName,
              tips: `Explore delicious ${itemName} recipes`,
              cooking_methods: ["Varies by recipe"],
              storage_info: "Follow individual recipe instructions"
            };
            const recipes = recipesByItem[itemName] || [];
            
            return (
              <article
                key={item.id}
                ref={item.name === highlightItem ? (el) => { highlightRef.current = el; } : undefined}
                className={`bg-brand-surface border-4 border-brand-black overflow-hidden transition-all shadow-brutal ${item.name === highlightItem ? "border-brand-lightgreen" : ""}`}
              >
                <div className="p-6 md:p-8 border-b-4 border-brand-black bg-brand-card">
                  <h2 className="font-mono text-2xl font-black text-white mb-3 uppercase tracking-tighter">{item.name}</h2>
                  <p className="text-brand-text text-sm mb-5 leading-relaxed font-mono">{item.tips}</p>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-brand-surface border-2 border-brand-border p-5">
                      <h3 className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider mb-3">
                        COOKING_METHODS
                      </h3>
                      <ul className="space-y-2">
                        {item.cooking_methods.map((method) => (
                          <li key={method} className="flex items-center gap-2 text-xs font-bold text-brand-text uppercase">
                            <span className="text-brand-lightgreen">›_</span>
                            {method}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-brand-surface border-2 border-brand-border p-5">
                      <h3 className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider mb-3">
                        STORAGE_INFO
                      </h3>
                      <p className="text-xs font-bold text-brand-text uppercase">{item.storage_info}</p>
                    </div>
                  </div>

                  {/* Generate more recipes button */}
                  <button
                    onClick={() => handleGenerate(item.name)}
                    disabled={generating === item.name}
                    className="flex items-center gap-2 text-xs font-bold text-black uppercase transition-colors disabled:opacity-50 mt-4 bg-brand-cyan px-4 py-2 border-2 border-black shadow-brutal-sm neo-press w-fit"
                  >
                    {generating === item.name ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    {generating === item.name ? "GENERATING_RECIPES..." : `GENERATE_MORE: ${item.name}`}
                  </button>
                </div>

                {recipes.map((dbRecipe, ri) => {
                  const key = `${item.name}-${dbRecipe.id}`;
                  const isExpanded = expandedRecipes[key] ?? (ri === 0);
                  const recipe = dbRecipeToRecipe(dbRecipe);
                  const favItem = { recipeId: dbRecipe.id };

                  return (
                    <div key={dbRecipe.id} className="border-b-2 border-brand-border last:border-b-0">
                      <button
                        onClick={() => toggleRecipe(key)}
                        className="w-full flex items-center justify-between p-6 md:px-8 hover:bg-brand-surface transition-colors text-left"
                      >
                        <div className="flex items-center gap-4">
                          <ChefHat className="w-5 h-5 text-brand-cyan" />
                          <span className="font-mono text-lg font-black text-white uppercase">
                            {recipe.name}
                          </span>
                          <FavoriteButton item={favItem} isFavorite={isFavorite(favItem)} onToggle={toggleFavorite} />
                        </div>
                        <div className="flex items-center gap-4 text-xs font-bold font-mono text-brand-muted uppercase">
                          <span className="hidden sm:flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-brand-cyan" />
                            {recipe.prepTime} PREP / {recipe.cookTime} COOK
                          </span>
                          <span className="hidden sm:flex items-center gap-1.5">
                            <Users className="w-4 h-4 text-brand-cyan" />
                            YIELD: {recipe.servings}
                          </span>
                          <span className="text-black text-lg bg-brand-lightgreen border-2 border-black w-8 h-8 flex items-center justify-center font-black shadow-brutal-sm">{isExpanded ? "−" : "+"}</span>
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="px-6 md:px-8 pb-8 border-t-2 border-brand-border pt-6 bg-brand-surface">
                          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                            {recipe.nutrition && <NutritionBadge nutrition={recipe.nutrition} />}
                            <div className="bg-brand-card border-2 border-brand-border px-2 py-1 shadow-brutal-sm">
                              <PrintRecipe recipe={recipe} itemName={item.name} categoryTitle={category.title} />
                            </div>
                          </div>
                          <div className="mb-8">
                            <h4 className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider mb-4">
                              INGREDIENTS
                            </h4>
                            <ul className="grid sm:grid-cols-2 gap-2">
                              {recipe.ingredients.map((ing, i) => (
                                <li key={i} className="flex items-center gap-2 text-xs font-bold text-brand-text bg-brand-card px-3 py-2 border-2 border-brand-border shadow-brutal-sm uppercase">
                                  <span className="text-brand-lightgreen">›_</span>
                                  {ing}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider mb-4">
                              INSTRUCTIONS
                            </h4>
                            <div className="bg-brand-card border-2 border-brand-border p-4 text-white shadow-brutal-sm">
                              <StepReader steps={recipe.steps} recipeName={recipe.name} />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </article>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-12 mb-8 font-mono">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="flex items-center gap-1 px-4 py-2 border-2 border-brand-border bg-brand-surface text-xs font-bold text-brand-text hover:bg-brand-card hover:text-white disabled:opacity-50 transition-colors uppercase shadow-brutal-sm neo-press"
            >
              <ChevronLeft className="w-4 h-4" /> PREVIOUS
            </button>
            <span className="text-xs font-black text-black bg-brand-cyan px-3 py-1 uppercase shadow-brutal-sm border-2 border-black">
              PAGE {page}/{totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="flex items-center gap-1 px-4 py-2 border-2 border-brand-border bg-brand-surface text-xs font-bold text-brand-text hover:bg-brand-card hover:text-white disabled:opacity-50 transition-colors uppercase shadow-brutal-sm neo-press"
            >
              NEXT <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
