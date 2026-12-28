import type { NutritionInfo } from "@/data/foodData";
import { Flame, Drumstick, Wheat, Droplets } from "lucide-react";

const NutritionBadge = ({ nutrition }: { nutrition: NutritionInfo }) => (
  <div className="flex flex-wrap gap-3 text-xs">
    <span className="flex items-center gap-1 bg-destructive/10 text-destructive px-2 py-1 rounded-full">
      <Flame className="w-3 h-3" /> {nutrition.calories} cal
    </span>
    <span className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-full">
      <Drumstick className="w-3 h-3" /> {nutrition.protein}g protein
    </span>
    <span className="flex items-center gap-1 bg-accent/20 text-accent-foreground px-2 py-1 rounded-full">
      <Wheat className="w-3 h-3" /> {nutrition.carbs}g carbs
    </span>
    <span className="flex items-center gap-1 bg-secondary/10 text-secondary px-2 py-1 rounded-full">
      <Droplets className="w-3 h-3" /> {nutrition.fat}g fat
    </span>
  </div>
);

export default NutritionBadge;
