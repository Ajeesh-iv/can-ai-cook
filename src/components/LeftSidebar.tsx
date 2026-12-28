import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useRecipesApi, type DbCategory } from "@/hooks/useRecipesApi";
import { Loader2, ChevronDown, List, Search, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export default function LeftSidebar() {
  const { getCategories } = useRecipesApi();
  const [categories, setCategories] = useState<DbCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const searchUsers = async () => {
      try {
        const { data } = await supabase
          .from("posts")
          .select("id, title, image_url")
          .ilike("title", `%${searchQuery}%`)
          .limit(5);
        if (data) setSearchResults(data);
      } catch (e) {
        // Fallback to searching local feed
        const local = localStorage.getItem("local_feed");
        if (local) {
          const feed = JSON.parse(local);
          const matched = feed
            .filter((p: any) => p.title.toLowerCase().includes(searchQuery.toLowerCase()));
          
          setSearchResults(matched.slice(0, 5));
        }
      }
    };
    const timer = setTimeout(searchUsers, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <nav aria-label="Ingredient Categories" className="bg-brand-card border-2 border-brand-border p-4 shadow-brutal flex flex-col gap-4 min-w-0 w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h3 className="font-mono text-xs font-bold uppercase text-brand-cyan tracking-wider">
          // RECIPE CATEGORIES
        </h3>
        
        {/* Search */}
        <div className="relative w-full sm:w-64">
          <div className="border border-brand-border bg-brand-surface p-2 flex items-center gap-2">
            <span className="font-mono text-brand-lightgreen font-bold text-xs">›_</span>
            <input 
              type="text" 
              placeholder="SEARCH RECIPE..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full font-mono text-xs bg-transparent text-brand-text placeholder:text-brand-muted focus:outline-none"
            />
          </div>
          {searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-brand-card border-2 border-brand-border shadow-brutal-sm z-20 max-h-60 overflow-y-auto custom-scrollbar">
              {searchResults.map((u) => (
                <Link 
                  key={u.id}
                  to={`/post/${u.id}`}
                  onClick={() => {
                    setSearchQuery("");
                    setSearchResults([]);
                  }}
                  className="flex items-center gap-2 p-3 hover:bg-brand-surface transition-colors border-b border-brand-border last:border-b-0 text-brand-text hover:text-brand-lightgreen"
                >
                  {u.image_url ? (
                    <img src={u.image_url} className="w-8 h-8 object-cover border border-brand-border" alt={u.title} />
                  ) : (
                    <div className="w-8 h-8 bg-brand-surface border border-brand-border flex items-center justify-center shrink-0">
                      <List className="w-4 h-4 text-brand-cyan" />
                    </div>
                  )}
                  <span className="text-xs font-mono font-bold line-clamp-1">{u.title}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-4">
          <Loader2 className="w-6 h-6 text-brand-lightgreen animate-spin" />
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row sm:overflow-x-auto gap-3 pb-2 custom-scrollbar max-h-96 sm:max-h-none overflow-y-auto sm:overflow-y-visible">
          <Link
            to="/favorites"
            className="bg-brand-surface border border-brand-border px-4 py-3 sm:py-2 font-mono font-bold text-sm sm:text-xs text-brand-text flex items-center justify-start sm:justify-center gap-3 sm:gap-2 hover:border-brand-lightgreen hover:text-brand-lightgreen transition-colors neo-press shadow-sm whitespace-nowrap w-full sm:w-auto sm:min-w-max"
            title="Favorites"
          >
            <span className="text-xl sm:text-sm leading-none">❤️</span>
            <span>FAVORITES</span>
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="bg-brand-surface border border-brand-border px-4 py-3 sm:py-2 font-mono font-bold text-sm sm:text-xs text-brand-text flex items-center justify-start sm:justify-center gap-3 sm:gap-2 hover:border-brand-lightgreen hover:text-brand-lightgreen transition-colors neo-press shadow-sm whitespace-nowrap w-full sm:w-auto sm:min-w-max"
              title={category.title}
            >
              <span className="text-xl sm:text-sm leading-none">{category.emoji || "🍽️"}</span>
              <span>{category.title}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
