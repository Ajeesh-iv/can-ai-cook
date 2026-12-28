import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChefHat, Sparkles, Lightbulb, Loader2 } from "lucide-react";
import { useRecipesApi, type DbCategory, type DbRecipe } from "@/hooks/useRecipesApi";
import { toast } from "sonner";
import QuickGenerate from "@/components/QuickGenerate";
import AIChatCompanion from "@/components/AIChatCompanion";
import CreateRecipeModal from "@/components/CreateRecipeModal";
import StepReader from "@/components/StepReader";
import NutritionBadge from "@/components/NutritionBadge";
import FavoriteButton from "@/components/FavoriteButton";
import { Clock, Users, Download, Share2 } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";

const Index = () => {
  const { getCategories, generateRecipes, loading } = useRecipesApi();
  const [categories, setCategories] = useState<DbCategory[]>([]);
  const [category, setCategory] = useState("");
  const [foodPrompt, setFoodPrompt] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generatedRecipes, setGeneratedRecipes] = useState<DbRecipe[]>([]);
  const [expandedRecipe, setExpandedRecipe] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [prefilledPost, setPrefilledPost] = useState<{ id: string; title: string; description?: string } | null>(null);
  const { toggleFavorite, isFavorite } = useFavorites();

  const downloadCSV = (recipe: DbRecipe) => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Name,Category,Prep Time,Cook Time,Servings,Calories\n"
      + `"${recipe.name}","${recipe.category_id}","${recipe.prep_time}","${recipe.cook_time}","${recipe.servings}","${recipe.calories || ''}"\n\n`
      + "Ingredients\n" + recipe.ingredients.map(i => `"${i}"`).join("\n") + "\n\n"
      + "Steps\n" + recipe.steps.map(s => `"${s}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${recipe.name.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadPDF = (recipe: DbRecipe) => {
    // A simple approach for PDF is to open a print window, since real PDF generation needs heavy libraries
    const printWindow = window.open('', '', 'height=600,width=800');
    if (!printWindow) return;
    printWindow.document.write('<html><head><title>' + recipe.name + '</title>');
    printWindow.document.write('<style>body { font-family: sans-serif; padding: 20px; } h1 { color: #8B4513; }</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write('<h1>' + recipe.name + '</h1>');
    printWindow.document.write('<p><strong>Prep:</strong> ' + recipe.prep_time + ' | <strong>Cook:</strong> ' + recipe.cook_time + ' | <strong>Servings:</strong> ' + recipe.servings + '</p>');
    printWindow.document.write('<h3>Ingredients</h3><ul>');
    recipe.ingredients.forEach(i => printWindow.document.write('<li>' + i + '</li>'));
    printWindow.document.write('</ul><h3>Steps</h3><ol>');
    recipe.steps.forEach(s => printWindow.document.write('<li>' + s + '</li>'));
    printWindow.document.write('</ol></body></html>');
    printWindow.document.close();
    printWindow.print();
  };

  const handleShareToCommunity = (recipe: DbRecipe) => {
    setPrefilledPost({
      id: "",
      title: recipe.name,
      description: `I just generated this amazing recipe with AI: ${recipe.name}! Ingredients: ${recipe.ingredients.slice(0,3).join(", ")}...`
    });
    setIsCreateModalOpen(true);
  };

  useEffect(() => {
    getCategories()
      .then(data => {
        setCategories(data);
        if (data.length > 0) setCategory(data[0].id);
      })
      .catch(console.error);
  }, [getCategories]);

  const handleGenerateRecipe = async () => {
    if (!category || !foodPrompt.trim()) {
      toast.error("Please select a category and enter a food name.");
      return;
    }
    setGenerating(true);
    try {
      const result = await generateRecipes(category, foodPrompt.trim(), 10);
      if (result?.recipes && result.recipes.length > 0) {
        setGeneratedRecipes(result.recipes);
        toast.success(`Generated ${result.recipes.length} recipes!`);
      } else {
        toast.error("No recipes were generated.");
      }
    } catch (e: any) {
      toast.error("Failed to generate recipes.");
    } finally {
      setGenerating(false);
    }
  };

  const handleWhatCanICook = async () => {
    if (!ingredients.trim()) {
      toast.error("Please enter some ingredients.");
      return;
    }
    setGenerating(true);
    try {
      // Use the first category as a default or a generic one if available
      const defaultCategory = categories[0]?.id || "";
      const result = await generateRecipes(defaultCategory, `Recipe using ${ingredients}`, 10);
      if (result?.recipes && result.recipes.length > 0) {
        setGeneratedRecipes(result.recipes);
        toast.success(`Generated recipes based on your ingredients!`);
      } else {
        toast.error("No recipes were generated.");
      }
    } catch (e: any) {
      toast.error("Failed to generate recipes from ingredients.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="flex flex-col min-h-full pb-24 gap-6 min-w-0 w-full">
      {/* Terminal Title Block */}
      <header className="bg-brand-card border-2 border-brand-border shadow-brutal p-6 relative overflow-hidden group">
        <div className="absolute -right-10 -top-10 opacity-5 group-hover:opacity-10 transition-opacity">
          <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-white"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
        <h1 className="font-mono text-3xl sm:text-4xl font-black text-white uppercase tracking-tighter mb-2">CAN_AI_COOK</h1>
        <p className="font-mono text-sm text-brand-cyan">Creating delicious recipes from your ingredients...</p>
      </header>

      <div className="grid sm:grid-cols-2 gap-6 min-w-0 w-full px-3 sm:px-4">
        {/* Card 1 */}
        <div className="bg-brand-card border-2 border-brand-border p-6 shadow-brutal relative flex flex-col min-w-0 w-full">
          <div className="absolute -top-3 -right-3 bg-brand-lightgreen border border-black text-black font-mono font-black text-[10px] px-2 py-0.5 shadow-brutal-sm">
            AI RECIPE
          </div>
          
          <h3 className="font-mono text-lg font-bold text-white mb-4 flex items-center gap-2 truncate">
            <span className="text-brand-lightgreen">›_</span> GENERATE_RECIPE_WITH_AI
          </h3>

          <div className="space-y-4 flex flex-col flex-grow min-w-0">
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-brand-surface border-2 border-brand-border p-3 font-mono text-sm text-brand-text focus:outline-none focus:border-brand-lightgreen appearance-none rounded-none cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.title}</option>
              ))}
            </select>
            
            <input 
              type="text"
              placeholder="What kind of recipe would you like?..."
              value={foodPrompt}
              onChange={(e) => setFoodPrompt(e.target.value)}
              className="w-full bg-brand-surface border-2 border-brand-border p-3 font-mono text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-lightgreen rounded-none"
            />
            
            <button 
              onClick={handleGenerateRecipe}
              disabled={generating}
              className="w-full bg-white text-black border-2 border-black p-3 font-mono font-black uppercase shadow-brutal neo-press flex justify-center items-center gap-2 mt-auto disabled:opacity-50"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin text-black" /> : <span className="text-brand-radar animate-pulse">●</span>}
              GENERATE_RECIPE
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-brand-card border-2 border-brand-border p-6 shadow-brutal relative flex flex-col min-w-0 w-full">
          <div className="absolute -top-3 -right-3 bg-brand-cyan border border-black text-black font-mono font-black text-[10px] px-2 py-0.5 shadow-brutal-sm">
            FROM INGREDIENTS
          </div>
          
          <h3 className="font-mono text-lg font-bold text-white mb-4 flex items-center gap-2 truncate">
            <span className="text-brand-cyan">›_</span> WHAT_CAN_I_COOK
          </h3>

          <div className="space-y-4 flex flex-col flex-grow min-w-0">
            <textarea 
              placeholder="ENTER YOUR INGREDIENTS..."
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              className="w-full bg-brand-surface border-2 border-brand-border p-3 font-mono text-sm text-brand-text placeholder:text-brand-muted focus:outline-none focus:border-brand-cyan rounded-none flex-grow resize-none min-h-[116px]"
            />
            
            <button 
              onClick={handleWhatCanICook}
              disabled={generating}
              className="w-full bg-brand-cyan text-black border-2 border-black p-3 font-mono font-black uppercase shadow-brutal neo-press flex justify-center items-center gap-2 mt-auto disabled:opacity-50"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin text-black" /> : <span className="text-brand-radar animate-pulse">●</span>}
              FIND RECIPES
            </button>
          </div>
        </div>
      </div>
        
        {/* Render Generated Recipes using the expanded view */}
        {generatedRecipes.length > 0 && (
          <div className="mt-12">
            <h3 className="font-display text-2xl font-bold text-white mb-6 drop-shadow-sm">Generated Recipes</h3>
            <div className="space-y-6">
              {generatedRecipes.map(recipe => {
                const isExpanded = expandedRecipe === recipe.id;
                const nutrition = recipe.calories != null ? {
                  calories: recipe.calories,
                  protein: recipe.protein ?? 0,
                  carbs: recipe.carbs ?? 0,
                  fat: recipe.fat ?? 0,
                } : undefined;

                return (
                  <div key={recipe.id} className="bg-brand-card border-2 border-brand-border shadow-brutal transition-all overflow-hidden flex flex-col">
                    <button
                      onClick={() => setExpandedRecipe(isExpanded ? null : recipe.id)}
                      className="w-full flex items-center justify-between p-4 sm:p-6 hover:bg-brand-surface transition-colors text-left"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-brand-lightgreen text-xl font-bold hidden sm:inline">›_</span>
                        <span className="font-mono text-xl sm:text-2xl font-black text-white uppercase tracking-tighter">{recipe.name}</span>
                        <FavoriteButton 
                          item={{ recipeId: recipe.id }} 
                          isFavorite={isFavorite({ recipeId: recipe.id })} 
                          onToggle={toggleFavorite} 
                        />
                      </div>
                      <div className="flex items-center gap-4 sm:gap-6 font-mono text-xs text-brand-muted">
                        <span className="hidden md:flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          {recipe.prep_time} + {recipe.cook_time}
                        </span>
                        <span className="hidden sm:flex items-center gap-1.5">
                          <Users className="w-4 h-4" />
                          {recipe.servings}
                        </span>
                        <span className="text-black bg-brand-lightgreen font-bold w-6 h-6 flex items-center justify-center border border-black shadow-brutal-sm shrink-0 text-lg">
                          {isExpanded ? "−" : "+"}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-4 sm:px-6 pb-6 pt-4 border-t-2 border-brand-border bg-brand-surface flex flex-col gap-6">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          {nutrition ? (
                            <NutritionBadge nutrition={nutrition} />
                          ) : <div/>}
                          
                          {/* Export and Share Actions */}
                          <div className="flex items-center gap-2 flex-wrap">
                            <button onClick={() => downloadCSV(recipe)} className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-card border border-brand-border hover:border-brand-lightgreen hover:text-brand-lightgreen text-brand-text font-mono text-xs font-bold transition-colors">
                              <Download className="w-3 h-3" /> CSV
                            </button>
                            <button onClick={() => downloadPDF(recipe)} className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-card border border-brand-border hover:border-brand-lightgreen hover:text-brand-lightgreen text-brand-text font-mono text-xs font-bold transition-colors">
                              <Download className="w-3 h-3" /> PDF / PRINT
                            </button>
                            <button onClick={() => handleShareToCommunity(recipe)} className="flex items-center gap-1.5 px-4 py-1.5 bg-brand-cyan text-black border border-black hover:bg-[#00d0dd] font-mono text-xs font-bold shadow-brutal-sm neo-press uppercase transition-colors">
                              <Share2 className="w-3 h-3" /> SHARE RECIPE
                            </button>
                          </div>
                        </div>

                        {/* Ingredients */}
                        <div>
                          <h4 className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider mb-3">
                            // INGREDIENTS
                          </h4>
                          <ul className="grid sm:grid-cols-2 gap-2">
                            {recipe.ingredients.map((ing, i) => (
                              <li key={i} className="flex items-center gap-2 text-xs font-mono text-brand-text bg-brand-card p-2 border border-brand-border">
                                <span className="w-1.5 h-1.5 rounded-none bg-brand-lightgreen flex-shrink-0" />
                                {ing}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Steps with Voice Reader */}
                        <div>
                          <h4 className="font-mono text-xs font-bold text-brand-cyan uppercase tracking-wider mb-3">
                            // PROCEDURE
                          </h4>
                          <div className="bg-brand-card border-2 border-brand-border p-4 shadow-brutal-sm text-white">
                            <StepReader steps={recipe.steps} recipeName={recipe.name} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

      {/* Learn Now & AI Chat Companion Section */}
      <section id="learn-now" className="mt-8">
        <div className="flex flex-col gap-8">
          
          <div className="bg-brand-card border-2 border-brand-border p-6 shadow-brutal text-center space-y-4">
            <h3 className="font-mono text-2xl font-black text-white uppercase">WELCOME_TO_CAN_AI_COOK</h3>
            <p className="font-mono text-sm text-brand-muted leading-relaxed max-w-2xl mx-auto">
              CAN_AI_COOK is the ultimate platform for culinary enthusiasts. Use our advanced AI to generate thousands of recipes instantly based on your mood or ingredients. Join our thriving community to share your dishes, like and comment on your friends' meals, and even "Remix" popular recipes with your own unique twist!
            </p>
          </div>

          <div>
            <AIChatCompanion />
          </div>

        </div>
      </section>

      <CreateRecipeModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        originalPost={prefilledPost}
      />
    </div>
  );
};

export default Index;
