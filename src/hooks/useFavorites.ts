import { useState, useCallback, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

const STORAGE_KEY = "cooking-guide-favorites";

export interface FavoriteItem {
  recipeId: string;
}

const getFavoritesKey = (item: FavoriteItem) => {
  return item.recipeId;
};

export const useFavorites = () => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Load favorites from DB or localStorage
  useEffect(() => {
    const load = async () => {
      if (user) {
        const { data } = await supabase
          .from("favorites")
          .select("recipe_id")
          .eq("user_id", user.$id);
        if (data) {
          setFavorites(
            data.map((row) => ({
              recipeId: row.recipe_id,
            }))
          );
        }
      } else {
        try {
          const stored = localStorage.getItem(STORAGE_KEY);
          setFavorites(stored ? JSON.parse(stored) : []);
        } catch {
          setFavorites([]);
        }
      }
      setLoading(false);
    };
    load();
  }, [user]);

  // Persist localStorage for non-logged-in users
  useEffect(() => {
    if (!user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }
  }, [favorites, user]);

  const toggleFavorite = useCallback(
    async (item: FavoriteItem) => {
      const key = getFavoritesKey(item);
      const exists = favorites.some((f) => getFavoritesKey(f) === key);

      if (exists) {
        setFavorites((prev) => prev.filter((f) => getFavoritesKey(f) !== key));
        if (user) {
          await supabase
            .from("favorites")
            .delete()
            .eq("user_id", user.$id)
            .eq("recipe_id", item.recipeId);
        }
      } else {
        setFavorites((prev) => [...prev, item]);
        if (user) {
          await supabase.from("favorites").insert({
            user_id: user.$id,
            recipe_id: item.recipeId,
          });
        }
      }
    },
    [favorites, user]
  );

  const isFavorite = useCallback(
    (item: FavoriteItem) =>
      favorites.some((f) => getFavoritesKey(f) === getFavoritesKey(item)),
    [favorites]
  );

  return { favorites, toggleFavorite, isFavorite, loading };
};
