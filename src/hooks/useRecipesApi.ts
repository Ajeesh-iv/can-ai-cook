import { useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface DbRecipe {
  id: string;
  category_id: string;
  item_name: string;
  name: string;
  servings: string;
  prep_time: string;
  cook_time: string;
  ingredients: string[];
  steps: string[];
  calories: number | null;
  protein: number | null;
  carbs: number | null;
  fat: number | null;
  created_at: string;
}

export interface DbFoodItem {
  id: string;
  category_id: string;
  name: string;
  tips: string;
  cooking_methods: string[];
  storage_info: string;
}

export interface DbCategory {
  id: string;
  title: string;
  emoji: string;
  description: string;
  color: string;
}

interface PaginatedResult {
  recipes: DbRecipe[];
  total: number;
  page: number;
  totalPages: number;
}

export const useRecipesApi = () => {
  const [loading, setLoading] = useState(false);

  const getCategories = useCallback(async (): Promise<DbCategory[]> => {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("title");
    if (error) throw error;
    return data || [];
  }, []);

  const getFoodItems = useCallback(async (categoryId: string): Promise<DbFoodItem[]> => {
    const { data, error } = await supabase
      .from("food_items")
      .select("*")
      .eq("category_id", categoryId)
      .order("name");
    if (error) throw error;
    return data || [];
  }, []);

  const getRecipes = useCallback(async (
    categoryId: string,
    itemName?: string,
    page = 1,
    perPage = 20
  ): Promise<PaginatedResult> => {
    setLoading(true);
    try {
      let query = supabase
        .from("recipes")
        .select("*", { count: "exact" })
        .eq("category_id", categoryId);

      if (itemName) query = query.eq("item_name", itemName);

      query = query
        .order("item_name")
        .order("name")
        .range((page - 1) * perPage, page * perPage - 1);

      const { data, error, count } = await query;
      if (error) throw error;

      return {
        recipes: data || [],
        total: count || 0,
        page,
        totalPages: Math.ceil((count || 0) / perPage),
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const searchRecipes = useCallback(async (
    query: string,
    limit = 12
  ): Promise<DbRecipe[]> => {
    const { data, error } = await supabase
      .from("recipes")
      .select("*")
      .or(`name.ilike.%${query}%,item_name.ilike.%${query}%`)
      .limit(limit);
    if (error) throw error;
    return data || [];
  }, []);

  const generateRecipes = useCallback(async (
    categoryId: string,
    itemName: string,
    count = 10
  ) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-recipes", {
        body: { category_id: categoryId, item_name: itemName, count },
      });
      if (error) throw error;
      return data;
    } finally {
      setLoading(false);
    }
  }, []);

  return { getCategories, getFoodItems, getRecipes, searchRecipes, generateRecipes, loading };
};
