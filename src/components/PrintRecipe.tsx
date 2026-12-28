import { Printer } from "lucide-react";
import type { Recipe } from "@/data/foodData";

interface PrintRecipeProps {
  recipe: Recipe;
  itemName: string;
  categoryTitle: string;
}

const PrintRecipe = ({ recipe, itemName, categoryTitle }: PrintRecipeProps) => {
  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${recipe.name} — ${itemName}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 40px; color: #111827; max-width: 800px; margin: 0 auto; }
          h1 { font-size: 28px; margin-bottom: 4px; font-weight: 800; color: #1e1b4b; }
          .meta { color: #6b7280; font-size: 14px; margin-bottom: 20px; border-bottom: 2px solid #6366f1; padding-bottom: 12px; }
          .category { font-size: 12px; text-transform: uppercase; letter-spacing: 2px; color: #9ca3af; margin-bottom: 8px; font-weight: 700; }
          h2 { font-size: 16px; text-transform: uppercase; letter-spacing: 1px; margin: 20px 0 10px; color: #4f46e5; }
          .ingredients { columns: 2; column-gap: 20px; }
          .ingredients li { font-size: 14px; margin-bottom: 6px; list-style: disc; margin-left: 20px; color: #374151; }
          .steps { counter-reset: step; }
          .steps li { counter-increment: step; font-size: 14px; margin-bottom: 12px; padding-left: 36px; position: relative; line-height: 1.6; list-style: none; color: #374151; }
          .steps li::before { content: counter(step); position: absolute; left: 0; top: 0; width: 24px; height: 24px; border-radius: 50%; background: #6366f1; color: white; font-size: 12px; font-weight: bold; display: flex; align-items: center; justify-content: center; }
          @media print { body { padding: 20px; } }
        </style>
      </head>
      <body>
        <div class="category">${categoryTitle} → ${itemName}</div>
        <h1>${recipe.name}</h1>
        <div class="meta">Prep: ${recipe.prepTime} | Cook: ${recipe.cookTime} | Serves: ${recipe.servings}</div>
        <h2>Ingredients</h2>
        <ul class="ingredients">
          ${recipe.ingredients.map((ing) => `<li>${ing}</li>`).join("")}
        </ul>
        <h2>Step-by-Step Procedure</h2>
        <ol class="steps">
          ${recipe.steps.map((step) => `<li>${step}</li>`).join("")}
        </ol>
      </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <button
      onClick={handlePrint}
      className="flex items-center gap-2 bg-white/5 text-zinc-300 border border-white/10 px-3 py-2 rounded-xl text-sm hover:bg-white/10 transition-colors shadow-sm font-bold"
      title="Print this recipe"
    >
      <Printer className="w-4 h-4" />
      Print
    </button>
  );
};

export default PrintRecipe;
