import { useState } from "react";
import { Sparkles, Loader2, ChefHat, Clock, Users } from "lucide-react";
import { toast } from "sonner";
import { useRecipesApi, type DbCategory, type DbRecipe } from "@/hooks/useRecipesApi";
import StepReader from "@/components/StepReader";
import NutritionBadge from "@/components/NutritionBadge";

const QuickGenerate = ({ categories }: { categories: DbCategory[] }) => {
  const { generateRecipes } = useRecipesApi();
  const [itemName, setItemName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generatedRecipes, setGeneratedRecipes] = useState<DbRecipe[]>([]);
  const [expandedRecipe, setExpandedRecipe] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!itemName.trim() || !selectedCategory) {
      toast.error("Please select a category and enter a food item name.");
      return;
    }
    setGenerating(true);
    setGeneratedRecipes([]);
    setExpandedRecipe(null);
    try {
      const result = await generateRecipes(selectedCategory, itemName.trim(), 10);
      const recipes: DbRecipe[] = result?.recipes || [];
      if (recipes.length === 0) {
        toast.error("No recipes were generated. Please try again.");
      } else {
        setGeneratedRecipes(recipes);
        setExpandedRecipe(recipes[0]?.id || null);
        toast.success(`Generated ${recipes.length} recipes for "${itemName.trim()}"!`);
      }
    } catch (e: any) {
      console.error(e);
      toast.error("Failed to generate recipes", { description: e?.message || "Please try again." });
    }
    setGenerating(false);
  };

  return (
    <section className="container mx-auto px-6 py-12">
      <div className="max-w-3xl mx-auto glass-panel border border-white/10 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        {/* Decorative background blur inside panel */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-sky-500/10 blur-[60px] rounded-full pointer-events-none -z-10" />
        
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-indigo-500/20 rounded-xl text-indigo-400 border border-indigo-500/30 shadow-inner shadow-indigo-500/20">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white drop-shadow-sm tracking-wide">Generate Recipes with AI</h2>
        </div>
        <p className="text-zinc-300 mb-8 text-sm">
          Enter any food item and we'll create 10 unique recipes instantly using AI — complete with ingredients, step-by-step instructions, and voice reading.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="flex-shrink-0 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-400 backdrop-blur-md transition-all shadow-inner"
          >
            <option value="" className="bg-zinc-900">Select category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id} className="bg-zinc-900">
                {c.emoji} {c.title}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="e.g. Paneer Tikka, Avocado Toast..."
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-400 backdrop-blur-md transition-all shadow-inner"
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
          />
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="flex items-center justify-center gap-2 rounded-2xl bg-indigo-500/20 px-6 py-3 text-sm font-bold text-indigo-400 hover:bg-indigo-500/30 border border-indigo-500/30 transition-all shadow-md disabled:opacity-50"
          >
            {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {generating ? "Generating..." : "Generate"}
          </button>
        </div>

        {/* Generated Recipes List */}
        {generatedRecipes.length > 0 && (
          <div className="mt-10 space-y-4">
            <h3 className="font-display text-lg font-bold text-white border-b border-white/10 pb-2 mb-4">
              {generatedRecipes.length} Recipes Generated for <span className="text-indigo-400">"{itemName}"</span>
            </h3>
            {generatedRecipes.map((recipe) => {
              const isExpanded = expandedRecipe === recipe.id;
              const nutrition = recipe.calories != null ? {
                calories: recipe.calories,
                protein: recipe.protein ?? 0,
                carbs: recipe.carbs ?? 0,
                fat: recipe.fat ?? 0,
              } : undefined;

              return (
                <div key={recipe.id} className="border border-white/10 rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm shadow-md transition-all hover:bg-white/10">
                  <button
                    onClick={() => setExpandedRecipe(isExpanded ? null : recipe.id)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400">
                        <ChefHat className="w-4 h-4" />
                      </div>
                      <span className="font-display text-base font-bold text-white drop-shadow-sm">{recipe.name}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-zinc-400 font-medium">
                      <span className="hidden sm:flex items-center gap-1">
                        <Clock className="w-4 h-4 text-indigo-400" />
                        {recipe.prep_time} + {recipe.cook_time}
                      </span>
                      <span className="hidden sm:flex items-center gap-1">
                        <Users className="w-4 h-4 text-sky-400" />
                        {recipe.servings}
                      </span>
                      <span className="text-indigo-400 text-lg font-bold ml-2">{isExpanded ? "−" : "+"}</span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-5 pb-6 pt-2 border-t border-white/10 bg-black/20">
                      {nutrition && (
                        <div className="mb-5 mt-3">
                          <NutritionBadge nutrition={nutrition} />
                        </div>
                      )}

                      {/* Ingredients */}
                      <div className="mb-6">
                        <h4 className="font-display text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">
                          Ingredients
                        </h4>
                        <ul className="grid sm:grid-cols-2 gap-2">
                          {recipe.ingredients.map((ing, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-zinc-300 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0 shadow-[0_0_5px_rgba(99,102,241,0.5)]" />
                              {ing}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Steps with Voice Reader */}
                      <div>
                        <h4 className="font-display text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">
                          Step-by-Step Procedure
                        </h4>
                        <StepReader steps={recipe.steps} recipeName={recipe.name} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default QuickGenerate;
