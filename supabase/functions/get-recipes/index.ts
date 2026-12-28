import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const categoryId = url.searchParams.get("category_id");
    const itemName = url.searchParams.get("item_name");
    const search = url.searchParams.get("search");
    const page = parseInt(url.searchParams.get("page") || "1");
    const perPage = Math.min(parseInt(url.searchParams.get("per_page") || "20"), 100);
    const offset = (page - 1) * perPage;

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Build query
    let query = supabase
      .from("recipes")
      .select("*", { count: "exact" });

    if (categoryId) query = query.eq("category_id", categoryId);
    if (itemName) query = query.eq("item_name", itemName);
    if (search) {
      query = query.or(`name.ilike.%${search}%,item_name.ilike.%${search}%`);
    }

    query = query.order("item_name").order("name").range(offset, offset + perPage - 1);

    const { data, error, count } = await query;

    if (error) throw error;

    return new Response(
      JSON.stringify({
        recipes: data,
        total: count,
        page,
        per_page: perPage,
        total_pages: Math.ceil((count || 0) / perPage),
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
