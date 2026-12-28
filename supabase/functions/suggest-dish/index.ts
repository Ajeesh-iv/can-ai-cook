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
    const { ingredients = [], count = 3 } = await req.json();
    const list = (Array.isArray(ingredients) ? ingredients : String(ingredients).split(","))
      .map((i: string) => String(i).trim())
      .filter(Boolean);

    if (list.length === 0) {
      return new Response(JSON.stringify({ error: "ingredients are required" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    const prompt = `I only have these ingredients at home: ${list.join(", ")}.
Basic pantry items (salt, pepper, water, cooking oil) are also available.
Suggest exactly ${Math.min(count, 5)} dishes I can actually prepare using ONLY these ingredients — do not introduce any other ingredient.
Return ONLY a JSON array (no markdown) where each object has exactly:
- name: string (dish name)
- servings: string (e.g. "2")
- prep_time: string (e.g. "10 min")
- cook_time: string (e.g. "20 min")
- ingredients: string[] (with quantities, only from my list plus basic pantry items)
- steps: string[] (5-8 clear step-by-step cooking instructions)
- calories: number (per serving)
- protein: number (grams per serving)
- carbs: number (grams per serving)
- fat: number (grams per serving)`;

    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${Deno.env.get("LOVABLE_API_KEY")}`,
      },
      body: JSON.stringify({
        model: "google/gemini-3.7-flash",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!aiResponse.ok) {
      const errText = await aiResponse.text();
      const status = aiResponse.status === 429 || aiResponse.status === 402 ? aiResponse.status : 500;
      return new Response(JSON.stringify({ error: `AI error: ${errText}` }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status,
      });
    }

    const aiData = await aiResponse.json();
    const content = aiData.choices?.[0]?.message?.content || "";
    let jsonStr = content;
    const match = content.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (match) jsonStr = match[1];
    const dishes = JSON.parse(jsonStr.trim());

    return new Response(JSON.stringify({ dishes }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
