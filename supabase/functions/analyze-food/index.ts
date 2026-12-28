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
    const { description, meal_type = "meal" } = await req.json();
    if (!description || !String(description).trim()) {
      return new Response(JSON.stringify({ error: "description is required" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    const prompt = `A person ate this ${meal_type}: "${description}".
Estimate its nutrition and judge how healthy it is.
Return ONLY a JSON object (no markdown) with exactly these fields:
- calories: number (total kcal for the portion described)
- protein: number (grams)
- carbs: number (grams)
- fat: number (grams)
- health_rating: string, one of "excellent", "good", "average", "poor"
- verdict: string (2-3 sentences in plain language saying whether this was a good choice and why)
- tips: string[] (2-4 short, practical suggestions to make it healthier)`;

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
    const analysis = JSON.parse(jsonStr.trim());

    return new Response(JSON.stringify(analysis), {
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
