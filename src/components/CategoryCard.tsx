import { Link } from "react-router-dom";
import type { DbCategory } from "@/hooks/useRecipesApi";

const CategoryCard = ({ category }: { category: DbCategory }) => (
  <Link
    to={`/category/${category.id}`}
    className={`group block rounded-xl border border-border p-6 ${category.color} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
  >
    <span className="text-4xl mb-4 block">{category.emoji}</span>
    <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
      {category.title}
    </h3>
    <p className="font-body text-sm text-muted-foreground leading-relaxed">
      {category.description}
    </p>
    <span className="font-body text-sm font-medium text-primary mt-4 inline-block group-hover:underline">
      View recipes →
    </span>
  </Link>
);

export default CategoryCard;
