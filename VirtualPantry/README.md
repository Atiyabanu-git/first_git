# Virtual Pantry

Virtual Pantry is a responsive browser-based app for managing kitchen ingredients and finding recipes. It uses plain HTML, CSS, and JavaScript, so it can be opened directly or served by any static web server.

## Features

- Browse ingredients by category or search by name
- Add custom ingredients to the pantry
- View selected pantry ingredients grouped by category
- See expiration dates for pantry items
- Create, save, and remove custom recipes
- Maintain a shopping list with searchable ingredient suggestions
- Move checked shopping items into the pantry automatically
- Find recipes that match selected pantry ingredients
- Browse random recipes from TheMealDB
- View full recipe details and estimated recipe nutrition
- Switch between light and dark themes

## How to Run

No build step or package installation is required.

### Open directly

Open `index.html` in a modern browser.

### Use a local server

From the project root, run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/VirtualPantry/`.

## Using the App

### Pantry

Select ingredients in the Add ingredients view to add them to My Pantry. Use the search field to filter ingredients, or use Add an ingredient to create a custom ingredient.

Open My Pantry to group selected items by category and manage them. An item's expiration date appears beside its pantry entry after it is added in the Expiration tracker.

### Recipes

Use See Recipes to find recipes ranked by how many selected pantry ingredients they use.

Use the Recipes tab to load random recipe ideas. Open any recipe card to view ingredients, instructions, external recipe links, and estimated nutrition.

### Shopping and expiration tracking

Add an ingredient to the shopping list. Typing a letter shows matching ingredient suggestions.

Check a shopping item to move it into My Pantry and remove it from the shopping list.

Use the Expiration tracker to add or update an expiration date for a selected pantry ingredient. Removing or deselecting that ingredient also removes its expiration entry.

## Data Storage

The app uses browser `localStorage`. Saved data includes:

- Selected and custom pantry ingredients
- Custom recipes
- Shopping list items
- Expiration dates
- Theme preference
- Nutrition lookup cache

Data remains in the current browser and is not sent to a server by the app.

## External Services

Recipe data, images, and instructions come from [TheMealDB](https://www.themealdb.com/api.php).

Nutrition estimates use [USDA FoodData Central](https://fdc.nal.usda.gov/). The Vercel deployment uses the `/api/nutrition` serverless function; set a `USDA_API_KEY` project environment variable in Vercel for reliable lookups. Keep the key server-side and never commit it. When the app is opened locally as a static page, it uses USDA's shared demo key, which may be rate-limited. Nutrition results are approximate estimates for the full recipe, may be incomplete, and are not verified dietary advice.

An internet connection is required for recipe and nutrition requests.

## Project Files

```text
index.html
style/
  design.css
javascript/
  working.js
footer-illustration.jpeg
```

## Browser Support

Use a current version of Chrome, Edge, Firefox, or Safari for the responsive layout, dialogs, `datalist` controls, and local storage features.

## Repository

Source: [Atiyabanu-git/first_git](https://github.com/Atiyabanu-git/first_git)
