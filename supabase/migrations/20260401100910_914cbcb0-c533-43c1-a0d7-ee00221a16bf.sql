
-- Create categories table
CREATE TABLE public.categories (
  id text PRIMARY KEY,
  title text NOT NULL,
  emoji text NOT NULL,
  description text NOT NULL,
  color text NOT NULL DEFAULT 'bg-secondary/10'
);

-- Create food_items table
CREATE TABLE public.food_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id text NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  tips text NOT NULL DEFAULT '',
  cooking_methods text[] NOT NULL DEFAULT ARRAY[]::text[],
  storage_info text NOT NULL DEFAULT '',
  UNIQUE(category_id, name)
);

-- Create recipes table
CREATE TABLE public.recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id text NOT NULL,
  item_name text NOT NULL,
  name text NOT NULL,
  servings text NOT NULL DEFAULT '4',
  prep_time text NOT NULL DEFAULT '10 min',
  cook_time text NOT NULL DEFAULT '30 min',
  ingredients text[] NOT NULL DEFAULT ARRAY[]::text[],
  steps text[] NOT NULL DEFAULT ARRAY[]::text[],
  calories integer,
  protein integer,
  carbs integer,
  fat integer,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.food_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipes ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Anyone can read categories" ON public.categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can read food items" ON public.food_items FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can read recipes" ON public.recipes FOR SELECT TO anon, authenticated USING (true);

-- Indexes for pagination
CREATE INDEX idx_recipes_category_item ON public.recipes(category_id, item_name);
CREATE INDEX idx_recipes_category ON public.recipes(category_id);
CREATE INDEX idx_food_items_category ON public.food_items(category_id);
