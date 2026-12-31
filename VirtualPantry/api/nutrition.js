module.exports = async function nutritionHandler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const ingredient = typeof req.query.ingredient === "string" ? req.query.ingredient.trim() : "";
  if (!ingredient || ingredient.length > 100) {
    return res.status(400).json({ error: "Provide a valid ingredient to look up." });
  }

  const apiKey = process.env.USDA_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({
      error: "USDA_API_KEY is not configured in the Vercel project environment variables.",
    });
  }

  const url = new URL("https://api.nal.usda.gov/fdc/v1/foods/search");
  url.searchParams.set("query", `${ingredient} raw`);
  url.searchParams.set("dataType", "Foundation,SR Legacy");
  url.searchParams.set("pageSize", "10");
  url.searchParams.set("api_key", apiKey);

  try {
    const response = await fetch(url);
    if (!response.ok) {
      const error = response.status === 429
        ? "USDA's request limit was reached. Try again later."
        : response.status === 401 || response.status === 403
          ? "USDA rejected the configured API key. Check USDA_API_KEY in Vercel."
          : `USDA nutrition lookup failed (HTTP ${response.status}).`;
      const status = response.status === 429 ? 429 : 502;
      return res.status(status).json({ error });
    }

    const data = await response.json();
    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
    return res.status(200).json({ foods: Array.isArray(data.foods) ? data.foods : [] });
  } catch (error) {
    console.error("USDA nutrition lookup failed.", error instanceof Error ? error.name : "Unknown error");
    return res.status(502).json({
      error: "USDA nutrition data could not be reached. Try again later.",
    });
  }
};
