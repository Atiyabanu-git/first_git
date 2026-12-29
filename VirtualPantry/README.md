# Virtual Pantry

A small browser-based pantry tracker. Open `index.html` to use it; no build step is required.

- Browse and select ingredients from the category cards, then open My Pantry to view selected items grouped by category or add them to the shopping list. Recipe suggestions use your selected pantry items; load additional matches in batches of 15.
- Add custom ingredients, save your own recipes, track expiration dates near the shopping list, and manage shopping items. Clearing bought shopping items adds them to your pantry.
- Use the Pantry and Recipes tabs to keep pantry management separate from recipe browsing.
- Pantry selections, custom recipes, expiration dates, shopping items, and the theme are saved in this browser.

Recipe suggestions and instructions use the free development API at [TheMealDB](https://www.themealdb.com/api.php). Nutrition estimates use ingredient data from [USDA FoodData Central](https://fdc.nal.usda.gov/) and approximate conversions from recipe measures. Successful ingredient lookups are cached in this browser to reduce requests. Estimates cover the full recipe, not a serving, and may be incomplete; they are not verified dietary advice. The browser uses the USDA demo key, which is rate-limited. An internet connection is needed for recipes and nutrition data.