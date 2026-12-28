import { useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useRecipesApi, type DbRecipe } from "@/hooks/useRecipesApi";
import { supabase } from "@/integrations/supabase/client";

interface SearchResult {
  categoryId: string;
  categoryEmoji: string;
  categoryTitle: string;
  itemName: string;
  recipeName?: string;
  type: "item" | "recipe";
}

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const debounceRef = useRef<number>();

  useEffect(() => {
    const q = query.toLowerCase().trim();
    if (q.length < 2) {
      setResults([]);
      return;
    }

    clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(async () => {
      // Search recipes
      const { data: recipes } = await supabase
        .from("recipes")
        .select("category_id, item_name, name")
        .or(`name.ilike.%${q}%,item_name.ilike.%${q}%`)
        .limit(12);

      // Get categories for emoji/title
      const { data: cats } = await supabase.from("categories").select("id, title, emoji");
      const catMap = new Map((cats || []).map((c) => [c.id, c]));

      const matches: SearchResult[] = [];
      const seen = new Set<string>();

      for (const r of recipes || []) {
        const cat = catMap.get(r.category_id);
        if (!cat) continue;

        // Add item match
        const itemKey = `${r.category_id}::${r.item_name}`;
        if (!seen.has(itemKey) && r.item_name.toLowerCase().includes(q)) {
          seen.add(itemKey);
          matches.push({
            categoryId: r.category_id,
            categoryEmoji: cat.emoji,
            categoryTitle: cat.title,
            itemName: r.item_name,
            type: "item",
          });
        }

        // Add recipe match
        matches.push({
          categoryId: r.category_id,
          categoryEmoji: cat.emoji,
          categoryTitle: cat.title,
          itemName: r.item_name,
          recipeName: r.name,
          type: "recipe",
        });
      }

      setResults(matches.slice(0, 12));
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const showDropdown = isFocused && query.length >= 2;

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Search ingredients, recipes, or categories..."
          className="w-full pl-12 pr-10 py-3 rounded-xl border border-border bg-card text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {showDropdown && (
        <div className="absolute z-50 mt-2 w-full bg-card border border-border rounded-xl shadow-lg overflow-hidden">
          {results.length === 0 ? (
            <p className="p-4 text-sm text-muted-foreground text-center">No results found</p>
          ) : (
            <ul className="max-h-80 overflow-y-auto divide-y divide-border">
              {results.map((r, i) => (
                <li key={i}>
                  <Link
                    to={`/category/${r.categoryId}`}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors"
                    onClick={() => { setQuery(""); setIsFocused(false); }}
                  >
                    <span className="text-xl flex-shrink-0">{r.categoryEmoji}</span>
                    <div className="min-w-0">
                      <p className="font-body text-sm font-medium text-foreground truncate">
                        {r.type === "recipe" ? r.recipeName : r.itemName}
                      </p>
                      <p className="font-body text-xs text-muted-foreground truncate">
                        {r.categoryTitle} → {r.itemName}
                      </p>
                    </div>
                    <span className="ml-auto text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full flex-shrink-0">
                      {r.type}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
