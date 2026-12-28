import { Link } from "react-router-dom";
import { useFavorites } from "@/hooks/useFavorites";
import { foodCategories } from "@/data/foodData";
import Footer from "@/components/Footer";
import StepReader from "@/components/StepReader";
import FavoriteButton from "@/components/FavoriteButton";
import { Heart, ChefHat, Clock, Users } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

import type { DbRecipe } from "@/hooks/useRecipesApi";

const FavoritesPage = () => {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const [expandedRecipes, setExpandedRecipes] = useState<Record<string, boolean>>({});
  const [dbRecipes, setDbRecipes] = useState<DbRecipe[]>([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      if (favorites.length === 0) return;
      
      const recipeIds = favorites.map(f => f.recipeId);
      const { data } = await supabase
        .from("recipes")
        .select("*")
        .in("id", recipeIds);
        
      if (data) setDbRecipes(data);
    };
    
    fetchRecipes();
  }, [favorites]);

  const toggleRecipe = (key: string) => {
    setExpandedRecipes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resolvedFavorites = favorites
    .map((fav) => {
      const dbRecipe = dbRecipes.find(r => r.id === fav.recipeId);
      
      let recipe;
      if (dbRecipe) {
        recipe = {
           name: dbRecipe.name,
           prepTime: dbRecipe.prep_time,
           cookTime: dbRecipe.cook_time,
           servings: dbRecipe.servings,
           ingredients: dbRecipe.ingredients,
           steps: dbRecipe.steps,
           nutrition: dbRecipe.calories != null ? { calories: dbRecipe.calories, protein: dbRecipe.protein || 0, carbs: dbRecipe.carbs || 0, fat: dbRecipe.fat || 0 } : undefined
        };
      }
      
      const cat = foodCategories.find((c) => c.id === dbRecipe?.category_id) || { id: dbRecipe?.category_id || "category", title: dbRecipe?.category_id || "category", emoji: "🍽️", items: [] };
      const item = { name: dbRecipe?.item_name || "item" };

      if (!recipe) return null;
      return { fav, cat, item, recipe };
    })
    .filter(Boolean) as { fav: any; cat: any; item: any; recipe: any }[];

  return (
    <div className="w-full font-mono pb-24 h-full overflow-y-auto">
      <header className="bg-brand-surface border-4 border-brand-black p-8 mb-8 mx-4 mt-4 shadow-brutal">
        <div className="flex flex-col gap-4">
          <Link to="/" className="text-xs font-black text-black bg-brand-cyan px-3 py-1.5 border-2 border-black hover:bg-white transition-colors uppercase w-fit shadow-brutal-sm neo-press">
            ← BACK TO HOME
          </Link>
          <div className="flex items-center gap-4">
            <Heart className="w-10 h-10 text-brand-black fill-brand-black" />
            <div>
              <h1 className="font-mono text-3xl md:text-4xl font-black text-white tracking-tighter uppercase">FAVORITES</h1>
              <p className="text-xs text-black font-black mt-2 bg-brand-lightgreen w-fit px-3 py-1 border-2 border-black shadow-brutal-sm uppercase">RECORDED: {favorites.length} ITEM{favorites.length !== 1 ? "S" : ""}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 pb-12">
        {resolvedFavorites.length === 0 ? (
          <div className="text-center py-20 bg-brand-card border-4 border-brand-black shadow-brutal mx-4">
            <Heart className="w-16 h-16 text-brand-muted mx-auto mb-4" />
            <h2 className="font-mono text-xl text-white mb-2 font-black uppercase tracking-tighter">NO FAVORITES YET</h2>
            <p className="text-brand-text mb-6 text-sm uppercase">MARK RECIPES WITH HEART TO STORE.</p>
            <Link to="/" className="text-black bg-white border-2 border-black px-6 py-3 font-black transition-colors shadow-brutal-sm neo-press uppercase text-xs inline-block hover:bg-brand-lightgreen">← EXPLORE</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {resolvedFavorites.map(({ fav, cat, item, recipe }) => {
              const key = fav.recipeId;
              const isExpanded = expandedRecipes[key] ?? false;

              return (
                <article key={key} className="bg-brand-card border-4 border-brand-black shadow-brutal overflow-hidden transition-all">
                  <div className="p-4 bg-brand-surface border-b-4 border-brand-black flex items-center gap-2 text-xs font-bold text-brand-text uppercase">
                    <span>{cat.emoji}</span>
                    <Link to={`/category/${cat.id}`} className="hover:text-brand-cyan transition-colors text-white">
                      {cat.title}
                    </Link>
                    <span className="text-brand-muted">→</span>
                    <span className="text-white">{item.name}</span>
                  </div>
                  <div>
                    <button
                      onClick={() => toggleRecipe(key)}
                      className="w-full flex items-center justify-between p-6 hover:bg-brand-surface transition-colors text-left"
                    >
                      <div className="flex items-center gap-4">
                        <ChefHat className="w-5 h-5 text-brand-cyan" />
                        <span className="font-mono text-lg font-black text-white uppercase">{recipe.name}</span>
                        <FavoriteButton item={fav} isFavorite={isFavorite(fav)} onToggle={toggleFavorite} />
                      </div>
                      <div className="flex items-center gap-4 text-xs font-bold text-brand-text uppercase">
                        <span className="hidden sm:flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          {recipe.prepTime} + {recipe.cookTime}
                        </span>
                        <span className="hidden sm:flex items-center gap-1.5">
                          <Users className="w-4 h-4" />
                          {recipe.servings}
                        </span>
                        <span className="text-black bg-white font-black text-lg border-2 border-black w-8 h-8 flex items-center justify-center shadow-brutal-sm">{isExpanded ? "−" : "+"}</span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-6 pb-8 bg-brand-surface border-t-4 border-brand-black pt-6">
                        <div className="mb-8">
                          <h4 className="font-mono text-sm font-black text-white uppercase tracking-tighter mb-4 bg-brand-black inline-block px-2 py-1">INGREDIENTS</h4>
                          <ul className="grid sm:grid-cols-2 gap-2">
                            {recipe.ingredients.map((ing, i) => (
                              <li key={i} className="flex items-center gap-2 text-xs font-bold text-white bg-brand-card px-3 py-2 border-2 border-brand-black uppercase shadow-brutal-sm">
                                <span className="w-2 h-2 bg-brand-cyan border border-black flex-shrink-0" />
                                {ing}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-mono text-sm font-black text-white uppercase tracking-tighter mb-4 bg-brand-black inline-block px-2 py-1">PROCEDURE</h4>
                          <div className="bg-brand-card border-4 border-brand-black p-4 text-white shadow-brutal">
                            <StepReader steps={recipe.steps} recipeName={recipe.name} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default FavoritesPage;
