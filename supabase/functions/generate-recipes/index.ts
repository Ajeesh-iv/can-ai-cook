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
    const { category_id, item_name, count = 10 } = await req.json();

    if (!category_id || !item_name) {
      return new Response(
        JSON.stringify({ error: "category_id and item_name are required" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    const batchSize = Math.min(count, 20);

    const prompt = `Generate exactly ${batchSize} unique, detailed cooking recipes for "${item_name}" (category: "${category_id}"). 
Each recipe must be a JSON object with these exact fields:
- name: string (creative, specific recipe name)
- servings: string (e.g. "4")
- prep_time: string (e.g. "15 min")
- cook_time: string (e.g. "30 min")
- ingredients: string[] (specific quantities and ingredients, 5-12 items)
- steps: string[] (clear, detailed cooking steps, 5-10 steps)
- calories: number (per serving)
- protein: number (grams per serving)
- carbs: number (grams per serving)
- fat: number (grams per serving)

Return ONLY a JSON array of recipe objects. No markdown, no explanation.`;

    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${Deno.env.get("LOVABLE_API_KEY")}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!aiResponse.ok) {
      const errText = await aiResponse.text();
      throw new Error(`AI proxy error: ${errText}`);
    }

    const aiData = await aiResponse.json();
    const content = aiData.choices?.[0]?.message?.content || "";
    
    // Parse JSON from response (handle markdown code blocks)
    let jsonStr = content;
    const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) jsonStr = jsonMatch[1];
    jsonStr = jsonStr.trim();
    
    const recipes = JSON.parse(jsonStr);

    if (!Array.isArray(recipes)) {
      throw new Error("AI did not return an array of recipes");
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Ensure food_item exists
    await supabase.from("food_items").upsert(
      { category_id, name: item_name, tips: "", cooking_methods: [], storage_info: "" },
      { onConflict: "category_id,name" }
    );

    // Insert recipes
    const inserts = recipes.map((r: any) => ({
      category_id,
      item_name,
      name: r.name,
      servings: r.servings || "4",
      prep_time: r.prep_time || "15 min",
      cook_time: r.cook_time || "30 min",
      ingredients: r.ingredients || [],
      steps: r.steps || [],
      calories: r.calories || null,
      protein: r.protein || null,
      carbs: r.carbs || null,
      fat: r.fat || null,
    }));

    const { data, error } = await supabase.from("recipes").insert(inserts).select();

    if (error) throw error;

    return new Response(
      JSON.stringify({ generated: data?.length || 0, recipes: data }),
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
