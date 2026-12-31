const categories = [
  { name: "Pantry staples", icon: "🫙", items: ["butter", "egg", "garlic", "milk", "onion", "sugar", "flour", "olive oil", "garlic powder", "white rice", "cinnamon", "ketchup", "soy sauce", "mayonnaise", "vegetable oil", "bread", "baking powder", "brown sugar", "oregano", "potato", "honey", "paprika", "baking soda", "vanilla", "spaghetti", "peanut butter", "chili powder", "cumin", "mustard", "chicken breast", "cheddar", "onion powder", "carrot", "basil", "parsley", "parmesan", "italian seasoning", "thyme", "bell pepper", "black pepper"] },
  {
    name: "Vegetables & greens",
    icon: "🥬",
    items: [
      "garlic", "onion", "bell pepper", "carrot", "spinach", "potato", "cucumber", "corn", "broccoli", "mushrooms",
      "cabbage", "cauliflower", "lettuce", "kale", "collard greens", "bok choy", "celery", "asparagus", "green beans", "peas",
      "snow peas", "okra", "eggplant", "zucchini", "pumpkin", "butternut squash", "sweet potato", "yam", "beet", "radish",
      "turnip", "leek", "scallion", "green chili", "red chili", "ginger", "fennel", "artichoke", "brussels sprouts", "bean sprouts",
      "chayote", "bitter melon", "bottle gourd", "ridge gourd", "drumstick pods", "napa cabbage", "watercress", "arugula", "swiss chard", "red cabbage",
    ],
  },
  {
    name: "Dairy & eggs",
    icon: "🥛",
    items: [
      "egg", "milk", "butter", "cheese", "yogurt", "cream", "whole milk", "skim milk", "low-fat milk", "buttermilk",
      "evaporated milk", "condensed milk", "powdered milk", "lactose-free milk", "goat milk", "sheep milk", "heavy cream", "whipping cream", "sour cream", "creme fraiche",
      "half-and-half", "cream cheese", "cottage cheese", "ricotta", "mascarpone", "mozzarella", "parmesan", "cheddar", "gouda", "feta",
      "swiss cheese", "provolone", "brie", "blue cheese", "goat cheese", "halloumi", "paneer", "queso fresco", "string cheese", "processed cheese",
      "ghee", "clarified butter", "salted butter", "unsalted butter", "egg white", "egg yolk", "quail egg", "duck egg", "goose egg", "ostrich egg",
    ],
  },
  {
    name: "Fruits",
    icon: "🍋",
    items: [
      "apple", "banana", "orange", "mango", "grape", "strawberry", "watermelon", "pineapple", "lemon", "lime",
      "pear", "peach", "plum", "cherry", "blueberry", "raspberry", "blackberry", "cranberry", "kiwi", "papaya",
      "avocado", "tomato", "coconut", "pomegranate", "guava", "grapefruit", "mandarin", "tangerine", "clementine", "cantaloupe",
      "honeydew", "fig", "date", "apricot", "nectarine", "passion fruit", "dragon fruit", "jackfruit", "lychee", "persimmon",
      "starfruit", "custard apple", "gooseberry", "blackcurrant", "mulberry", "raisins", "prunes", "plantain", "sweet lime", "sugar apple",
    ],
  },
  {
    name: "Pasta",
    icon: "🍝",
    items: [
      "spaghetti", "penne", "macaroni", "fettuccine", "linguine", "rigatoni", "farfalle", "fusilli", "rotini", "ravioli",
      "lasagna noodles", "angel hair pasta", "shell pasta", "orzo", "tortellini", "pappardelle", "bucatini", "cavatappi", "ziti", "tagliatelle",
      "capellini", "vermicelli", "ditalini", "orecchiette", "gnocchi", "cannelloni", "manicotti", "egg noodles", "rice noodles", "udon noodles",
      "ramen noodles", "soba noodles", "glass noodles", "chow mein noodles", "lo mein noodles", "rice vermicelli", "elbow macaroni", "jumbo pasta shells", "rotelle", "lasagnette",
      "whole wheat pasta", "gluten-free pasta", "chickpea pasta", "lentil pasta", "spinach pasta", "tomato pasta", "fresh pasta", "dried pasta", "instant noodles", "yakisoba noodles",
    ],
  },
  {
    name: "Grains & cereals",
    icon: "🌾",
    items: [
      "rice", "white rice", "brown rice", "basmati rice", "jasmine rice", "wild rice", "arborio rice", "sushi rice", "black rice", "red rice",
      "quinoa", "oats", "rolled oats", "steel-cut oats", "oatmeal", "barley", "pearl barley", "bulgur", "couscous", "farro",
      "millet", "sorghum", "buckwheat", "amaranth", "teff", "cornmeal", "polenta", "grits", "wheat berries", "cracked wheat",
      "whole wheat", "rye", "spelt", "freekeh", "semolina", "corn flakes", "bran flakes", "wheat flakes", "rice cereal", "puffed rice",
      "granola", "muesli", "oat cereal", "puffed wheat cereal", "shredded wheat cereal", "cream of wheat", "cream of rice", "oat bran", "wheat bran", "popcorn",
    ],
  },
  {
    name: "Baking",
    icon: "🧁",
    items: [
      "all-purpose flour", "bread flour", "cake flour", "whole wheat flour", "self-rising flour", "almond flour", "coconut flour", "pastry flour", "corn flour", "rice flour",
      "baking powder", "baking soda", "active dry yeast", "instant yeast", "fresh yeast", "cocoa powder", "chocolate chips", "dark chocolate", "milk chocolate", "vanilla extract",
      "almond extract", "salt", "powdered sugar", "granulated sugar", "brown sugar", "butter", "unsalted butter", "shortening", "eggs", "buttermilk",
      "milk", "sour cream", "cream cheese", "cornstarch", "cream of tartar", "molasses", "honey", "maple syrup", "corn syrup", "shredded coconut",
      "rolled oats", "raisins", "food coloring", "sprinkles", "pie crust", "tart shells", "cookie dough", "cake mix", "brownie mix", "muffin mix",
    ],
  },
  {
    name: "Sugar & sweeteners",
    icon: "🍯",
    items: [
      "granulated sugar", "white sugar", "brown sugar", "light brown sugar", "dark brown sugar", "powdered sugar", "confectioners' sugar", "caster sugar", "superfine sugar", "raw sugar",
      "turbinado sugar", "demerara sugar", "muscovado sugar", "coconut sugar", "palm sugar", "date sugar", "maple sugar", "vanilla sugar", "cinnamon sugar", "sanding sugar",
      "pearl sugar", "rock sugar", "sugar cubes", "honey", "maple syrup", "agave nectar", "corn syrup", "high-fructose corn syrup", "golden syrup", "molasses",
      "blackstrap molasses", "treacle", "brown rice syrup", "rice syrup", "barley malt syrup", "glucose syrup", "fructose", "dextrose", "glucose", "sucrose",
      "lactose", "maltose", "invert sugar", "simple syrup", "pancake syrup", "date syrup", "agave syrup", "stevia", "monk fruit sweetener", "sucralose",
    ],
  },
  {
    name: "Seasonings & spices",
    icon: "🧂",
    items: [
      "salt", "black pepper", "white pepper", "garlic powder", "onion powder", "paprika", "smoked paprika", "chili powder", "cayenne pepper", "red pepper flakes",
      "cumin", "coriander", "turmeric", "cinnamon", "nutmeg", "cloves", "allspice", "ginger", "oregano", "basil",
      "thyme", "rosemary", "parsley", "cilantro", "dill", "sage", "bay leaves", "mint", "chives", "tarragon",
      "marjoram", "curry powder", "garam masala", "italian seasoning", "cajun seasoning", "taco seasoning", "poultry seasoning", "pumpkin pie spice", "mustard seeds", "mustard powder",
      "fennel seeds", "sesame seeds", "poppy seeds", "celery seed", "cardamom", "star anise", "saffron", "sumac", "lemon pepper", "seasoning salt",
    ],
  },
  {
    name: "Meats",
    icon: "🍗",
    items: [
      "chicken breast", "chicken thigh", "chicken drumsticks", "chicken wings", "whole chicken", "ground chicken", "turkey breast", "ground turkey", "whole turkey", "turkey legs",
      "ground beef", "beef steak", "sirloin steak", "ribeye steak", "beef tenderloin", "beef brisket", "beef chuck roast", "stew beef", "short ribs", "flank steak",
      "skirt steak", "beef ribs", "ground pork", "pork chops", "pork tenderloin", "pork shoulder", "pork ribs", "bacon", "ham", "sausage",
      "italian sausage", "breakfast sausage", "hot dogs", "prosciutto", "salami", "pepperoni", "lamb chops", "ground lamb", "lamb shoulder", "lamb shank",
      "duck breast", "whole duck", "veal cutlets", "ground veal", "pork belly", "pancetta", "chorizo", "corned beef", "deli turkey", "deli ham",
    ],
  },
  {
    name: "Seafoods",
    icon: "🐟",
    items: [
      "salmon", "tuna", "shrimp", "prawns", "cod", "tilapia", "haddock", "halibut", "trout", "catfish",
      "sardines", "anchovies", "mackerel", "herring", "mahi-mahi", "swordfish", "snapper", "sea bass", "grouper", "flounder",
      "pollock", "sole", "hake", "perch", "walleye", "eel", "octopus", "squid", "calamari", "scallops",
      "clams", "mussels", "oysters", "crab", "lobster", "crawfish", "crab legs", "king crab", "snow crab", "blue crab",
      "dungeness crab", "bay scallops", "sea scallops", "smoked salmon", "canned tuna", "canned sardines", "fish fillets", "white fish", "fish sticks", "crab meat",
    ],
  },
  {
    name: "Pre-made doughs & wrappers",
    icon: "🥟",
    items: [
      "pizza dough", "pie crust", "puff pastry", "phyllo dough", "biscuit dough", "cookie dough", "crescent roll dough", "cinnamon roll dough", "pizza crust", "tart shells",
      "wonton wrappers", "egg roll wrappers", "spring roll wrappers", "dumpling wrappers", "gyoza wrappers", "empanada dough", "puff pastry sheets", "pie dough", "shortcrust pastry", "croissant dough",
      "refrigerated biscuits", "crescent rolls", "cinnamon rolls", "bread dough", "bread rolls", "sourdough dough", "naan dough", "pita dough", "tortilla dough", "flour tortillas",
      "corn tortillas", "rice paper wrappers", "lumpia wrappers", "samosa wrappers", "pierogi dough", "pasta sheets", "lasagna sheets", "manicotti shells", "cannoli shells", "puff pastry shells",
      "phyllo cups", "pizza base", "flatbread dough", "focaccia dough", "pretzel dough", "bagel dough", "challah dough", "brioche dough", "roti dough", "paratha dough",
    ],
  },
  {
    name: "Oils & dressings",
    icon: "🫒",
    items: [
      "olive oil", "extra virgin olive oil", "vegetable oil", "canola oil", "avocado oil", "coconut oil", "sesame oil", "peanut oil", "sunflower oil", "corn oil",
      "grapeseed oil", "walnut oil", "flaxseed oil", "safflower oil", "soybean oil", "ranch dressing", "italian dressing", "caesar dressing", "balsamic vinaigrette", "vinaigrette",
      "honey mustard dressing", "blue cheese dressing", "thousand island dressing", "french dressing", "greek dressing", "sesame ginger dressing", "poppy seed dressing", "lemon dressing", "green goddess dressing", "russian dressing",
      "catalina dressing", "chipotle ranch dressing", "asian sesame dressing", "raspberry vinaigrette", "cranberry vinaigrette", "creamy italian dressing", "light ranch dressing", "fat-free italian dressing", "garlic vinaigrette", "herb vinaigrette",
      "red wine vinaigrette", "white wine vinaigrette", "apple cider vinaigrette", "honey balsamic dressing", "avocado dressing", "tahini dressing", "yogurt dressing", "miso dressing", "blue cheese vinaigrette", "sesame dressing",
    ],
  },
  {
    name: "Canned food",
    icon: "🥫",
    items: [
      "canned tomatoes", "diced tomatoes", "crushed tomatoes", "whole peeled tomatoes", "tomato paste", "tomato sauce", "tomato puree", "canned corn", "creamed corn", "canned peas",
      "canned green beans", "canned carrots", "canned mushrooms", "canned potatoes", "canned spinach", "canned beets", "canned pumpkin", "canned chickpeas", "canned black beans", "canned kidney beans",
      "canned pinto beans", "canned cannellini beans", "canned navy beans", "canned lentils", "canned baked beans", "canned refried beans", "canned coconut milk", "canned pineapple", "canned peaches", "canned pears",
      "canned fruit cocktail", "canned mandarin oranges", "canned olives", "canned artichokes", "canned jalapenos", "canned green chiles", "canned tuna", "canned salmon", "canned sardines", "canned anchovies",
      "canned chicken", "canned ham", "canned chili", "canned soup", "chicken noodle soup", "tomato soup", "cream of mushroom soup", "canned broth", "chicken broth", "beef broth",
    ],
  },
];

const storageKeys = {
  ingredients: "virtual-pantry-ingredients",
  customIngredients: "virtual-pantry-custom-ingredients",
  customRecipes: "virtual-pantry-custom-recipes",
  shopping: "virtual-pantry-shopping-list",
  expirations: "virtual-pantry-expiration-dates",
  nutritionCache: "virtual-pantry-nutrition-cache",
  theme: "virtual-pantry-theme",
};

const defaultIngredients = ["garlic", "onion", "tomato", "rice", "egg"];
const ingredientGroups = document.querySelector("#ingredient-groups");
const pantryInventory = document.querySelector("#pantry-inventory");
const pantryRecipeResults = document.querySelector("#pantry-recipe-results");
const pantryRecipeStatus = document.querySelector("#pantry-recipe-status");
const randomRecipeResults = document.querySelector("#random-recipe-results");
const randomRecipeStatus = document.querySelector("#random-recipe-status");
const pantrySummary = document.querySelector("#pantry-summary");
let selectedIngredients = readArray(storageKeys.ingredients, defaultIngredients);
let customIngredients = readArray(storageKeys.customIngredients, []);
let customRecipes = readArray(storageKeys.customRecipes, []);
let shoppingItems = readArray(storageKeys.shopping, []);
let expirationItems = readArray(storageKeys.expirations, []);
let pantryRecipeRequest = 0;
let pantryRecipeCandidates = [];
let pantryRecipeOffset = 0;
let randomRecipeRequest = 0;
let nutritionRequest = 0;
const expandedIngredientLists = new Set();
const recipeDetailsById = new Map();
const nutritionLookupCache = new Map();
const recipeBatchSize = 15;
const nutritionBatchSize = 4;
const foodDataCentralDemoKey = "DEMO_KEY";
const useNutritionDemoKey = window.location.protocol === "file:"
  || window.location.hostname === "localhost"
  || window.location.hostname === "127.0.0.1";

function readArray(key, fallback) {
  const value = localStorage.getItem(key);
  if (!value) return [...fallback];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [...fallback];
  } catch (error) {
    console.error(`Could not read saved pantry data for "${key}".`, error);
    return [...fallback];
  }
}

function readObject(key, fallback) {
  const value = localStorage.getItem(key);
  if (!value) return { ...fallback };

  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : { ...fallback };
  } catch (error) {
    console.error(`Could not read saved data for "${key}".`, error);
    return { ...fallback };
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;",
  })[character]);
}

function renderIngredientChip(item) {
  const selected = selectedIngredients.includes(item);
  const expiration = expirationItems.find((entry) => entry.ingredient === item);
  const daysUntilExpiry = expiration ? getDaysUntilExpiry(expiration.date) : null;
  const expiryClass = daysUntilExpiry === null ? "" : daysUntilExpiry < 0 ? "is-expired" : daysUntilExpiry <= 3 ? "is-soon" : "";
  const expiryLabel = daysUntilExpiry === null ? "" : `<small class="${expiryClass}">${escapeHTML(formatExpiry(daysUntilExpiry))}</small>`;
  return `<button class="ingredient-chip${selected ? " is-selected" : ""}" type="button" data-ingredient="${escapeHTML(item)}" aria-pressed="${selected}"><span>${escapeHTML(item)}</span>${expiryLabel}</button>`;
}

function renderPantry(search = "") {
  const query = search.trim().toLowerCase();
  const categoryIngredients = new Set(categories.flatMap((category) => category.items));
  const groups = categories.map((category) => ({
    ...category,
    totalCount: category.items.length,
    selectedCount: category.items.filter((item) => selectedIngredients.includes(item)).length,
    items: category.items.filter((item) => item.includes(query)),
  })).filter((category) => category.items.length);

  const remainingCustomIngredients = customIngredients.filter((item) => !categoryIngredients.has(item));
  const extraItems = remainingCustomIngredients.filter((item) => item.toLowerCase().includes(query));
  if (extraItems.length) {
    groups.push({
      name: "My ingredients",
      icon: "✨",
      items: extraItems,
      totalCount: remainingCustomIngredients.length,
      selectedCount: remainingCustomIngredients.filter((item) => selectedIngredients.includes(item)).length,
    });
  }

  if (!groups.length) {
    ingredientGroups.innerHTML = '<p class="empty-state ingredient-empty">No ingredients match your search. Try adding one below.</p>';
  } else {
    ingredientGroups.innerHTML = groups.map((category, index) => {
      return `
        <section class="ingredient-group" data-category="${escapeHTML(category.name)}">
          <div class="ingredient-heading">
            <div>
              <h3>${category.icon} ${escapeHTML(category.name)}</h3>
              <p>${category.selectedCount}/${category.totalCount} ingredients</p>
            </div>
            <button class="ingredient-group-toggle" type="button" data-toggle-category aria-expanded="${expandedIngredientLists.has(category.name)}" aria-controls="ingredient-chips-${index}" aria-label="${expandedIngredientLists.has(category.name) ? "Show fewer" : "Show all"} ${escapeHTML(category.name)} ingredients">${expandedIngredientLists.has(category.name) ? "⌃" : "⌄"}</button>
          </div>
          <div class="ingredient-chips" id="ingredient-chips-${index}">
            ${category.items.map(renderIngredientChip).join("")}
            <button class="ingredient-chip ingredient-more" type="button" data-toggle-ingredient-list hidden></button>
          </div>
        </section>`;
    }).join("");
    updateIngredientOverflow();
  }

  renderPantryInventory();
  const summary = `<strong>${selectedIngredients.length}</strong> ingredient${selectedIngredients.length === 1 ? "" : "s"} selected`;
  pantrySummary.innerHTML = summary;
  document.querySelector("#pantry-picker-summary").innerHTML = summary;
  updatePantryHeading();
  if (pantryInventory.hidden) {
    document.querySelector("#add-more-ingredients").innerHTML = `My Pantry <span class="count-badge" id="pantry-button-count">${selectedIngredients.length}</span>`;
  }
}

function updatePantryHeading() {
  const categoriesVisible = !document.querySelector("#pantry-picker").hidden;
  const pantryPage = document.querySelector("#pantry-page");
  document.querySelector("#pantry-page-heading").hidden = categoriesVisible;
  pantryPage.classList.toggle("is-picker-open", categoriesVisible);
}

function renderPantryInventory() {
  const selectedByCategory = new Map();
  for (const ingredient of selectedIngredients) {
    const category = categories.find((entry) => entry.name !== "Pantry staples" && entry.items.includes(ingredient))
      || categories.find((entry) => entry.items.includes(ingredient));
    const categoryName = category?.name || "My ingredients";
    if (!selectedByCategory.has(categoryName)) selectedByCategory.set(categoryName, []);
    selectedByCategory.get(categoryName).push(ingredient);
  }

  if (!selectedIngredients.length) {
    pantryInventory.innerHTML = '<p class="empty-state">Your pantry is empty. Select Add more to choose ingredients.</p>';
    return;
  }

  const groups = [...selectedByCategory.entries()].map(([name, items]) => {
    const category = categories.find((entry) => entry.name === name);
    return {
      name,
      icon: category?.icon || "✨",
      items,
    };
  });

  pantryInventory.innerHTML = `
    <div class="pantry-inventory-groups">
      ${groups.map((group) => `
        <section class="pantry-selected-group" aria-label="${escapeHTML(group.name)}">
          <h3>${group.icon} ${escapeHTML(group.name)}</h3>
          <ul>
            ${group.items.map((ingredient) => `
              <li class="pantry-item">
                ${(() => {
                  const expiration = expirationItems.find((entry) => entry.ingredient === ingredient);
                  const days = expiration ? getDaysUntilExpiry(expiration.date) : null;
                  const expiryClass = days === null ? "" : days < 0 ? "is-expired" : days <= 3 ? "is-soon" : "";
                  const expiryLabel = days === null ? "" : `<small class="pantry-expiry ${expiryClass}">${escapeHTML(formatExpiry(days))}</small>`;
                  return `<div class="pantry-item-name"><span>${escapeHTML(ingredient)}</span>${expiryLabel}</div>`;
                })()}
                <button class="pantry-item-action" type="button" data-add-shopping="${escapeHTML(ingredient)}" aria-label="Add ${escapeHTML(ingredient)} to shopping list" title="Add to shopping list">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h2l2.2 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.4L22 8H7"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M15 10v5m-2.5-2.5h5"/></svg>
                </button>
                <button class="pantry-item-action" type="button" data-remove-pantry="${escapeHTML(ingredient)}" aria-label="Remove ${escapeHTML(ingredient)} from pantry" title="Remove from pantry">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16m-10 0V4h4v3m4 0-1 14H7L6 7m4 4v6m4-6v6"/></svg>
                </button>
              </li>`).join("")}
          </ul>
        </section>`).join("")}
    </div>
    <p class="pantry-action-feedback" id="pantry-action-feedback" role="status" aria-live="polite"></p>`;
}

function updateIngredientOverflow() {
  ingredientGroups.querySelectorAll(".ingredient-group").forEach((group) => {
    const categoryName = group.dataset.category;
    const chipsContainer = group.querySelector(".ingredient-chips");
    const chips = [...chipsContainer.querySelectorAll("[data-ingredient]")];
    const moreButton = chipsContainer.querySelector("[data-toggle-ingredient-list]");
    const categoryButton = group.querySelector("[data-toggle-category]");

    chips.forEach((chip) => {
      chip.hidden = false;
    });

    const rows = [...new Set(chips.map((chip) => chip.offsetTop))].sort((first, second) => first - second);
    const visibleRows = new Set(rows.slice(0, 2));
    const hiddenChips = chips.filter((chip) => !visibleRows.has(chip.offsetTop));
    const listExpanded = expandedIngredientLists.has(categoryName);

    chips.forEach((chip) => {
      chip.hidden = !listExpanded && hiddenChips.includes(chip);
    });
    moreButton.hidden = hiddenChips.length === 0;
    if (hiddenChips.length) {
      moreButton.textContent = listExpanded ? "Show less" : `+${hiddenChips.length} more`;
      moreButton.setAttribute("aria-expanded", String(listExpanded));
      moreButton.setAttribute("aria-label", listExpanded ? `Show fewer ${categoryName} ingredients` : `Show ${hiddenChips.length} more ${categoryName} ingredients`);
    }

    categoryButton.setAttribute("aria-expanded", String(listExpanded));
    categoryButton.setAttribute("aria-label", `${listExpanded ? "Show fewer" : "Show all"} ${categoryName} ingredients`);
    categoryButton.textContent = listExpanded ? "⌃" : "⌄";
  });
}

function getDaysUntilExpiry(date) {
  if (typeof date !== "string") return null;
  const parts = date.split("-").map(Number);
  if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return null;

  const [year, month, day] = parts;
  const expiryDay = Date.UTC(year, month - 1, day);
  const today = new Date();
  const todayDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((expiryDay - todayDay) / 86400000);
}

function formatExpiry(days) {
  if (days < -1) return `Expired ${Math.abs(days)} days ago`;
  if (days === -1) return "Expired yesterday";
  if (days === 0) return "Expires today";
  if (days === 1) return "Expires tomorrow";
  return `Expires in ${days} days`;
}

function renderExpirationTracker() {
  const select = document.querySelector("#expiration-ingredient");
  const selectedValue = select.value;
  const availableIngredients = [...new Set(selectedIngredients)]
    .sort((first, second) => first.localeCompare(second));

  select.innerHTML = `<option value="">${availableIngredients.length ? "Select an item" : "Select pantry items first"}</option>${availableIngredients
    .map((ingredient) => `<option value="${escapeHTML(ingredient)}">${escapeHTML(ingredient)}</option>`)
    .join("")}`;
  select.disabled = !availableIngredients.length;
  if (availableIngredients.includes(selectedValue)) select.value = selectedValue;

  const list = document.querySelector("#expiration-list");
  if (!expirationItems.length) {
    list.innerHTML = '<li class="empty-state">No expiration dates yet. Add one above to get a reminder.</li>';
    return;
  }

  list.innerHTML = [...expirationItems]
    .sort((first, second) => first.date.localeCompare(second.date))
    .map((item) => {
      const days = getDaysUntilExpiry(item.date);
      const expiryClass = days === null ? "is-expired" : days < 0 ? "is-expired" : days <= 3 ? "is-soon" : "";
      const label = days === null ? "Check expiration date" : formatExpiry(days);
      const dateLabel = days === null ? item.date : new Date(`${item.date}T00:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
      return `
        <li class="expiry-row">
          <div class="expiry-item-details">
            <strong>${escapeHTML(item.ingredient)}</strong>
            <span class="expiry-badge ${expiryClass}">${escapeHTML(label)}</span>
            <span class="expiry-date-label">${escapeHTML(dateLabel)}</span>
          </div>
          <button class="icon-button" type="button" data-remove-expiry="${escapeHTML(item.ingredient)}" aria-label="Remove expiration date for ${escapeHTML(item.ingredient)}">✕</button>
        </li>`;
    }).join("");
}

function renderCustomRecipes() {
  const list = document.querySelector("#custom-recipe-list");
  if (!customRecipes.length) {
    list.innerHTML = '<p class="empty-state">Your saved recipes will appear here.</p>';
    return;
  }

  list.innerHTML = customRecipes.map((recipe, index) => `
    <article class="custom-recipe-card">
      <div>
        <h3>${escapeHTML(recipe.name)}</h3>
        <p>${escapeHTML(recipe.ingredients)}</p>
      </div>
      <button class="icon-button" type="button" data-remove-recipe="${index}" aria-label="Remove ${escapeHTML(recipe.name)}">✕</button>
    </article>`).join("");
}

function renderShoppingList() {
  const list = document.querySelector("#shopping-list");
  document.querySelector("#shopping-count").textContent = String(shoppingItems.filter((item) => !item.bought).length);
  if (!shoppingItems.length) {
    list.innerHTML = '<li class="empty-state">Your shopping list is empty.</li>';
    return;
  }

  list.innerHTML = shoppingItems.map((item, index) => `
    <li class="shopping-row${item.bought ? " is-bought" : ""}">
      <label>
        <input type="checkbox" data-shopping-check="${index}" ${item.bought ? "checked" : ""}>
        <span>${escapeHTML(item.name)}</span>
      </label>
      <button class="icon-button" type="button" data-remove-shopping="${index}" aria-label="Remove ${escapeHTML(item.name)}">✕</button>
    </li>`).join("");
}

function getPantryNameForShoppingItem(name) {
  const cleanedName = name.trim().toLowerCase().replace(/\s*\(\d+\)\s*$/, "").trim();
  const knownIngredients = [...categories.flatMap((category) => category.items), ...customIngredients];
  const exactMatch = knownIngredients.find((item) => item === cleanedName);
  if (exactMatch) return exactMatch;

  const singularCandidates = [
    cleanedName.endsWith("ies") ? `${cleanedName.slice(0, -3)}y` : "",
    cleanedName.endsWith("oes") ? cleanedName.slice(0, -2) : "",
    cleanedName.endsWith("s") && !cleanedName.endsWith("ss") ? cleanedName.slice(0, -1) : "",
  ];
  return singularCandidates.find((candidate) => knownIngredients.includes(candidate)) || cleanedName;
}

async function fetchJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`API returned HTTP ${response.status}.`);
  return response.json();
}

function getRecipeIngredients(meal) {
  const ingredients = [];
  for (let index = 1; index <= 20; index += 1) {
    const ingredient = meal[`strIngredient${index}`]?.trim();
    if (ingredient) ingredients.push(ingredient);
  }
  return ingredients;
}

function getRecipeIngredientEntries(meal) {
  const ingredients = [];
  for (let index = 1; index <= 20; index += 1) {
    const ingredient = meal[`strIngredient${index}`]?.trim();
    if (ingredient) ingredients.push({ ingredient, measure: meal[`strMeasure${index}`]?.trim() || "" });
  }
  return ingredients;
}

function safeExternalUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
  } catch {
    return "";
  }
}

function normalizeNutritionQuery(ingredient) {
  return ingredient.toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/\b(?:fresh|raw|chopped|diced|minced|sliced|grated|crushed|boneless|skinless|optional)\b/g, " ")
    .replace(/\bcloves?\b/g, " ")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseMeasure(measure) {
  let normalized = measure.trim().toLowerCase()
    .replace(/(\d)\s*([½¼¾⅓⅔⅛⅜⅝⅞])/g, "$1 $2");
  const fractions = { "½": "1/2", "¼": "1/4", "¾": "3/4", "⅓": "1/3", "⅔": "2/3", "⅛": "1/8", "⅜": "3/8", "⅝": "5/8", "⅞": "7/8" };
  normalized = normalized.replace(/[½¼¾⅓⅔⅛⅜⅝⅞]/g, (fraction) => fractions[fraction]);

  const range = normalized.match(/^(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)(?:\s+|$)(.*)$/);
  if (range) {
    return { quantity: (Number(range[1]) + Number(range[2])) / 2, unit: range[3] };
  }

  const amount = normalized.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)(?:\s+|$)(.*)$/);
  if (!amount) return null;

  const amountText = amount[1];
  const parts = amountText.split(/\s+/);
  let quantity;
  if (parts.length === 2) {
    const [whole, fraction] = parts;
    const [numerator, denominator] = fraction.split("/").map(Number);
    quantity = Number(whole) + numerator / denominator;
  } else if (amountText.includes("/")) {
    const [numerator, denominator] = amountText.split("/").map(Number);
    quantity = numerator / denominator;
  } else {
    quantity = Number(amountText);
  }
  return Number.isFinite(quantity) ? { quantity, unit: amount[2] } : null;
}

function estimatePieceWeight(ingredient) {
  const name = ingredient.toLowerCase();
  if (/\begg\b/.test(name)) return 50;
  if (/\bgarlic\b/.test(name)) return 3;
  if (/\bonion\b/.test(name)) return 110;
  if (/\btomato\b/.test(name)) return 120;
  if (/\bpotato\b/.test(name)) return 170;
  if (/\bcarrot\b/.test(name)) return 60;
  if (/\blemon\b/.test(name)) return 60;
  if (/\blime\b/.test(name)) return 45;
  if (/\b(?:bell pepper|pepper)\b/.test(name)) return 120;
  if (/\bchicken breast\b/.test(name)) return 175;
  return 100;
}

function estimateMeasureGrams(measure, ingredient) {
  const parsed = parseMeasure(measure);
  if (!parsed || parsed.quantity <= 0) return null;
  const unit = parsed.unit;
  const packageSize = unit.match(/(\d+(?:\.\d+)?)\s*(kg|g|ml|l|oz|ounces?|lbs?|pounds?)\b/);
  if (packageSize) {
    const size = Number(packageSize[1]);
    const unitName = packageSize[2];
    const multiplier = unitName === "kg" || unitName === "l" ? 1000
      : unitName === "oz" || unitName.startsWith("ounce") ? 28.35
        : unitName === "lb" || unitName === "lbs" || unitName.startsWith("pound") ? 453.59
          : 1;
    return parsed.quantity * size * multiplier;
  }
  if (/\b(?:kg|kilograms?)\b/.test(unit)) return parsed.quantity * 1000;
  if (/\b(?:g|grams?)\b/.test(unit)) return parsed.quantity;
  if (/\b(?:mg|milligrams?)\b/.test(unit)) return parsed.quantity / 1000;
  if (/\b(?:ml|milliliters?)\b/.test(unit)) return parsed.quantity;
  if (/\b(?:l|liters?)\b/.test(unit)) return parsed.quantity * 1000;
  if (/\b(?:oz|ounces?)\b/.test(unit)) return parsed.quantity * 28.35;
  if (/\b(?:lb|lbs|pounds?)\b/.test(unit)) return parsed.quantity * 453.59;

  const name = ingredient.toLowerCase();
  if (/\b(?:cups?|c)\b/.test(unit)) {
    const cupWeight = /\bflour\b/.test(name) ? 125
      : /\b(?:rice|grains?)\b/.test(name) ? 185
        : /\bspinach\b/.test(name) ? 30
          : /\b(?:oats?|cereal)\b/.test(name) ? 90
            : /\b(?:oil|butter)\b/.test(name) ? 218
              : /\bcheese\b/.test(name) ? 110
                : 240;
    return parsed.quantity * cupWeight;
  }
  if (/\b(?:tbsp|tablespoons?)\b/.test(unit)) {
    const tablespoonWeight = /\bhoney\b/.test(name) ? 21 : /\bflour\b/.test(name) ? 8 : 15;
    return parsed.quantity * tablespoonWeight;
  }
  if (/\b(?:tsp|teaspoons?)\b/.test(unit)) {
    const teaspoonWeight = /\bhoney\b/.test(name) ? 7 : 5;
    return parsed.quantity * teaspoonWeight;
  }
  if (/\bcloves?\b/.test(unit)) return parsed.quantity * (/\bgarlic\b/.test(name) ? 3 : 5);
  if (/\bslices?\b/.test(unit)) return parsed.quantity * (/\bbread\b/.test(name) ? 30 : 25);
  if (/\bpinches?\b/.test(unit)) return parsed.quantity * 0.3;
  if (/\bhandfuls?\b/.test(unit)) return parsed.quantity * 30;
  if (/\bbunch(?:es)?\b/.test(unit)) return parsed.quantity * (/\bspinach\b/.test(name) ? 250 : 50);
  if (/\b(?:large|medium|small|whole|pieces?|heads?|stalks?|sprigs?|fillets?|cans?|packages?)\b/.test(unit) || !unit.trim()) {
    return parsed.quantity * estimatePieceWeight(ingredient);
  }
  return parsed.quantity * estimatePieceWeight(ingredient);
}

async function lookupFoodNutrition(ingredient) {
  const query = normalizeNutritionQuery(ingredient);
  if (!query) return null;
  if (nutritionLookupCache.has(query)) return nutritionLookupCache.get(query);
  const savedNutrition = readObject(storageKeys.nutritionCache, {});
  if (Number.isFinite(savedNutrition[query]?.calories)) {
    const cached = Promise.resolve(savedNutrition[query]);
    nutritionLookupCache.set(query, cached);
    return cached;
  }

  const url = useNutritionDemoKey
    ? new URL("https://api.nal.usda.gov/fdc/v1/foods/search")
    : new URL("/api/nutrition", window.location.origin);
  if (useNutritionDemoKey) {
    url.searchParams.set("query", `${query} raw`);
    url.searchParams.set("dataType", "Foundation,SR Legacy");
    url.searchParams.set("pageSize", "10");
    url.searchParams.set("api_key", foodDataCentralDemoKey);
  } else {
    url.searchParams.set("ingredient", query);
  }

  const request = fetchNutritionJSON(url.href)
    .then((data) => {
      const foods = data.foods || [];
      const queryWords = query.split(/\s+/).map((word) => word.endsWith("s") && word.length > 3 ? word.slice(0, -1) : word);
      const food = foods.find((candidate) => {
        const description = candidate.description.toLowerCase();
        return queryWords.every((word) => description.includes(word));
      }) || foods[0];
      if (!food) return null;

      const nutrients = new Map((food.foodNutrients || []).map((nutrient) => [nutrient.nutrientId, Number(nutrient.value)]));
      const result = {
        calories: nutrients.get(1008),
        protein: nutrients.get(1003),
        fat: nutrients.get(1004),
        carbs: nutrients.get(1005),
      };
      if (Number.isFinite(result.calories)) {
        const nutritionCache = readObject(storageKeys.nutritionCache, {});
        nutritionCache[query] = result;
        try {
          save(storageKeys.nutritionCache, nutritionCache);
        } catch (error) {
          console.error("Could not cache USDA nutrition data.", error);
        }
      }
      return result;
    })
    .catch((error) => {
      nutritionLookupCache.delete(query);
      throw error;
    });
  nutritionLookupCache.set(query, request);
  return request;
}

async function fetchNutritionJSON(url) {
  const response = await fetch(url);
  let data = null;
  try {
    data = await response.json();
  } catch {
    if (response.ok) throw new Error("The nutrition service returned an invalid response.");
  }
  if (!response.ok) {
    const detail = typeof data?.error === "string"
      ? data.error
      : typeof data?.message === "string"
        ? data.message
        : "";
    const message = response.status === 429
      ? "USDA's request limit was reached. Try again later."
      : detail || `Nutrition lookup failed (HTTP ${response.status}).`;
    throw new Error(message);
  }
  return data;
}

function formatNutritionAmount(value, unit) {
  if (!Number.isFinite(value)) return `0 ${unit}`;
  return `${unit === "kcal" ? Math.round(value) : value.toFixed(1)} ${unit}`;
}

function setNutritionStatus(message) {
  const nutrition = document.querySelector("#recipe-nutrition");
  const status = document.createElement("p");
  status.className = "nutrition-status";
  status.textContent = message;
  nutrition.replaceChildren(status);
}

function renderNutritionEstimate(nutrients, coveredIngredients, totalIngredients) {
  const nutrition = document.querySelector("#recipe-nutrition");
  const coverage = coveredIngredients < totalIngredients
    ? `Nutrition data was available for ${coveredIngredients} of ${totalIngredients} ingredients; values may be incomplete.`
    : `Nutrition data was available for all ${totalIngredients} ingredients.`;
  const values = [
    ["Calories", formatNutritionAmount(nutrients.calories, "kcal")],
    ["Protein", formatNutritionAmount(nutrients.protein, "g")],
    ["Carbohydrates", formatNutritionAmount(nutrients.carbs, "g")],
    ["Fat", formatNutritionAmount(nutrients.fat, "g")],
  ];
  nutrition.innerHTML = `
    <div class="nutrition-grid">
      ${values.map(([label, value]) => `<div class="nutrition-value"><strong>${escapeHTML(value)}</strong><span>${escapeHTML(label)}</span></div>`).join("")}
    </div>
    <p class="nutrition-attribution">${escapeHTML(coverage)} Approximate values calculated from ingredient amounts and USDA FoodData Central nutrient data. <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noreferrer">About the data</a></p>`;
}

async function loadNutritionEstimate(meal, requestId) {
  setNutritionStatus("Calculating estimated nutrition...");
  const ingredients = getRecipeIngredientEntries(meal);
  const measured = ingredients
    .map((item) => ({ ...item, grams: estimateMeasureGrams(item.measure, item.ingredient) }))
    .filter((item) => item.grams !== null);

  if (!measured.length) {
    setNutritionStatus("Nutrition estimates are unavailable because no ingredient quantities could be interpreted.");
    return;
  }

  const totals = { calories: 0, protein: 0, fat: 0, carbs: 0 };
  let included = 0;
  let firstError = null;
  for (let index = 0; index < measured.length; index += nutritionBatchSize) {
    const batch = measured.slice(index, index + nutritionBatchSize);
    const results = await Promise.allSettled(batch.map((item) => lookupFoodNutrition(item.ingredient)));
    if (requestId !== nutritionRequest) return;

    for (let resultIndex = 0; resultIndex < results.length; resultIndex += 1) {
      const result = results[resultIndex];
      if (result.status !== "fulfilled") {
        if (!firstError) firstError = result.reason;
        continue;
      }
      if (!result.value || !Number.isFinite(result.value.calories)) continue;
      const factor = batch[resultIndex].grams / 100;
      totals.calories += result.value.calories * factor;
      totals.protein += (result.value.protein || 0) * factor;
      totals.fat += (result.value.fat || 0) * factor;
      totals.carbs += (result.value.carbs || 0) * factor;
      included += 1;
    }
  }

  if (requestId !== nutritionRequest) return;
  if (!included) {
    const message = firstError instanceof Error
      ? firstError.message
      : "No matching USDA nutrition data was found for this recipe.";
    setNutritionStatus(`Nutrition estimates are unavailable. ${message}`);
    return;
  }
  renderNutritionEstimate(totals, included, ingredients.length);
}

function openRecipeDetails(meal) {
  const dialog = document.querySelector("#recipe-dialog");
  const content = document.querySelector("#recipe-dialog-content");
  const requestId = ++nutritionRequest;
  const ingredients = getRecipeIngredientEntries(meal);
  const image = safeExternalUrl(meal.strMealThumb);
  const source = safeExternalUrl(meal.strSource);
  const video = safeExternalUrl(meal.strYoutube);
  const detailLinks = [
    source ? `<a href="${escapeHTML(source)}" target="_blank" rel="noreferrer">Original recipe ↗</a>` : "",
    video ? `<a href="${escapeHTML(video)}" target="_blank" rel="noreferrer">Watch video ↗</a>` : "",
  ].filter(Boolean).join("");

  content.innerHTML = `
    <header class="recipe-dialog-header">
      <div>
        <p class="eyebrow">${escapeHTML([meal.strCategory, meal.strArea].filter(Boolean).join(" · ") || "THEMEALDB RECIPE")}</p>
        <h2 id="recipe-dialog-title">${escapeHTML(meal.strMeal)}</h2>
      </div>
      <button class="icon-button" type="button" data-close-recipe-dialog aria-label="Close recipe details">✕</button>
    </header>
    ${image ? `<img class="recipe-detail-image" src="${escapeHTML(image)}" alt="${escapeHTML(meal.strMeal)}">` : ""}
    <div class="recipe-detail-columns">
      <section>
        <h3>Ingredients</h3>
        <ul class="recipe-detail-ingredients">
          ${ingredients.map((item) => `<li>${escapeHTML(item.measure || "To taste")} · ${escapeHTML(item.ingredient)}</li>`).join("")}
        </ul>
      </section>
      <section>
        <h3>Instructions</h3>
        <p class="recipe-instructions">${escapeHTML(meal.strInstructions?.trim() || "Instructions are not available for this recipe.")}</p>
        ${detailLinks ? `<div class="recipe-detail-links">${detailLinks}</div>` : ""}
      </section>
    </div>
    <section class="nutrition-section" aria-labelledby="nutrition-heading">
      <h3 id="nutrition-heading">Estimated nutrition</h3>
      <p class="nutrition-disclaimer">Approximate estimates based on ingredient quantities.</p>
      <div id="recipe-nutrition" aria-live="polite"><p class="nutrition-status">Calculating estimated nutrition...</p></div>
    </section>`;

  if (!dialog.open) dialog.showModal();
  loadNutritionEstimate(meal, requestId).catch((error) => {
    if (requestId !== nutritionRequest) return;
    console.error("Could not calculate recipe nutrition estimates.", error);
  });
}

function getRecipeIds(results) {
  return new Set([...results.querySelectorAll(".recipe-card")].map((card) => card.dataset.recipeId));
}

function normalizeIngredientName(ingredient) {
  const name = ingredient
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[_\s-]+/g, " ")
    .trim();
  const aliases = {
    eggs: "egg",
    tomatoes: "tomato",
    onions: "onion",
    potatoes: "potato",
    garlics: "garlic",
    rices: "rice",
    "olive oils": "olive oil",
    "chicken breasts": "chicken breast",
  };
  if (aliases[name]) return aliases[name];
  if (name.endsWith("ies")) return `${name.slice(0, -3)}y`;
  if (name.endsWith("oes")) return name.slice(0, -2);
  return name.endsWith("s") && !/(ss|us|is|ous)$/.test(name) ? name.slice(0, -1) : name;
}

function getPantryMatchPercentage(meal) {
  const pantry = [...new Set(selectedIngredients
    .filter((item) => item.trim())
    .map(normalizeIngredientName))];
  if (!pantry.length) return 0;
  const recipeIngredients = new Set(getRecipeIngredients(meal).map(normalizeIngredientName));
  const matchCount = pantry.filter((item) => {
    if (recipeIngredients.has(item)) return true;
    return [...recipeIngredients].some((recipeItem) =>
      item.length >= 6 && recipeItem.length >= 6 &&
      (recipeItem.includes(item) || item.includes(recipeItem))
    );
  }).length;
  return Math.round((matchCount / pantry.length) * 100);
}

function renderRecipeCards(results, recipes) {
  results.insertAdjacentHTML("beforeend", recipes.map(({ meal }) => {
    const ingredients = getRecipeIngredients(meal);
    const percentage = getPantryMatchPercentage(meal);
    const image = meal.strMealThumb ? `<img src="${escapeHTML(meal.strMealThumb)}" alt="" loading="lazy">` : "";
    return `
      <article class="recipe-card" data-recipe-id="${escapeHTML(meal.idMeal)}">
        ${image}
        <div class="recipe-card-body">
          <div class="recipe-card-heading">
            <h3>${escapeHTML(meal.strMeal)}</h3>
            <span class="match-badge">${percentage}% pantry match</span>
          </div>
          <p class="recipe-meta">${escapeHTML([meal.strCategory, meal.strArea].filter(Boolean).join(" · ") || "MealDB recipe")}</p>
          <p class="recipe-ingredients">${escapeHTML(ingredients.slice(0, 6).join(", "))}${ingredients.length > 6 ? "…" : ""}</p>
          <button class="recipe-view-button" type="button" data-view-recipe="${escapeHTML(meal.idMeal)}">View recipe ↗</button>
        </div>
      </article>`;
  }).join(""));
}

async function loadPantryRecipes() {
  const requestId = ++pantryRecipeRequest;
  const pantry = [...new Set(selectedIngredients
    .filter((item) => item.trim())
    .map(normalizeIngredientName))];
  pantryRecipeResults.innerHTML = "";
  pantryRecipeCandidates = [];
  pantryRecipeOffset = 0;
  document.querySelector("#load-more-pantry-recipes").hidden = true;
  pantryRecipeStatus.classList.remove("is-error");

  if (!pantry.length) {
    pantryRecipeStatus.textContent = "Select some ingredients in your pantry to find matching recipes.";
    return;
  }

  pantryRecipeStatus.textContent = "Finding recipes that match your pantry…";
  try {
    const searchResults = [];
    for (let index = 0; index < pantry.length; index += 6) {
      const ingredientSearches = pantry.slice(index, index + 6).map(async (ingredient) => {
        const query = normalizeIngredientName(ingredient).replace(/\s+/g, "_");
        const data = await fetchJSON(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(query)}`);
        return { ingredient, meals: data.meals || [] };
      });
      searchResults.push(...await Promise.all(ingredientSearches));
      if (requestId !== pantryRecipeRequest) return;
    }

    const excludedIds = getRecipeIds(randomRecipeResults);
    const candidates = new Map();
    for (const result of searchResults) {
      for (const meal of result.meals) {
        if (excludedIds.has(String(meal.idMeal))) continue;
        const candidate = candidates.get(meal.idMeal) || { meal, matchedPantryItems: new Set() };
        candidate.matchedPantryItems.add(result.ingredient);
        candidates.set(meal.idMeal, candidate);
      }
    }

    pantryRecipeCandidates = [...candidates.values()]
      .sort((first, second) => second.matchedPantryItems.size - first.matchedPantryItems.size);

    if (!pantryRecipeCandidates.length) {
      pantryRecipeStatus.textContent = "No matching recipes were found. Try selecting different pantry ingredients.";
      return;
    }

    await loadNextPantryRecipeBatch(requestId);
  } catch (error) {
    if (requestId !== pantryRecipeRequest) return;
    console.error("Could not load pantry-matched recipes from TheMealDB.", error);
    pantryRecipeStatus.textContent = "Recipes couldn't be loaded. Check your internet connection and try again.";
    pantryRecipeStatus.classList.add("is-error");
  }
}

async function loadNextPantryRecipeBatch(requestId) {
  const start = pantryRecipeOffset;
  const batch = pantryRecipeCandidates.slice(start, start + recipeBatchSize);
  if (!batch.length || requestId !== pantryRecipeRequest) return;

  pantryRecipeOffset += batch.length;
  const loadMoreButton = document.querySelector("#load-more-pantry-recipes");
  loadMoreButton.hidden = true;
  pantryRecipeStatus.classList.remove("is-error");
  pantryRecipeStatus.textContent = pantryRecipeResults.children.length
    ? "Loading more pantry matches…"
    : "Loading recipe details…";

  try {
    const details = await Promise.all(batch.map(async ({ meal, matchedPantryItems }) => {
      const data = await fetchJSON(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(meal.idMeal)}`);
      const fullMeal = data.meals?.[0];
      return fullMeal ? { meal: fullMeal, matchedPantryItems } : null;
    }));
    if (requestId !== pantryRecipeRequest) return;

    const excludedIds = getRecipeIds(randomRecipeResults);
    const recipes = details
      .filter((recipe) => recipe && !excludedIds.has(String(recipe.meal.idMeal)) && getPantryMatchPercentage(recipe.meal) > 0)
      .sort((first, second) => getPantryMatchPercentage(second.meal) - getPantryMatchPercentage(first.meal));
    for (const { meal } of recipes) recipeDetailsById.set(String(meal.idMeal), meal);
    renderRecipeCards(pantryRecipeResults, recipes);

    const remaining = pantryRecipeCandidates.length - pantryRecipeOffset;
    pantryRecipeStatus.textContent = pantryRecipeResults.children.length
      ? `Showing ${pantryRecipeResults.children.length} recipe ideas ranked by your pantry.`
      : "No new matching recipes were found.";
    loadMoreButton.hidden = remaining <= 0;
    if (remaining > 0) loadMoreButton.textContent = `Load more recipes (${remaining} available)`;
  } catch (error) {
    if (requestId !== pantryRecipeRequest) return;
    pantryRecipeOffset = start;
    console.error("Could not load more pantry-matched recipes from TheMealDB.", error);
    pantryRecipeStatus.textContent = "More recipes couldn't be loaded. Check your internet connection and try again.";
    pantryRecipeStatus.classList.add("is-error");
    loadMoreButton.textContent = pantryRecipeResults.children.length ? "Retry loading more" : "Retry loading recipes";
    loadMoreButton.hidden = false;
  }
}

async function loadRandomRecipes() {
  const requestId = ++randomRecipeRequest;
  randomRecipeResults.innerHTML = "";
  document.querySelector("#load-more-random-recipes").hidden = true;
  randomRecipeStatus.classList.remove("is-error");
  return loadRandomRecipeBatch(requestId, false);
}

async function loadRandomRecipeBatch(requestId, append) {
  const loadMoreButton = document.querySelector("#load-more-random-recipes");
  if (append) {
    loadMoreButton.hidden = false;
    loadMoreButton.disabled = true;
    loadMoreButton.textContent = "Finding more random recipes…";
  } else {
    loadMoreButton.hidden = true;
  }
  randomRecipeStatus.classList.remove("is-error");
  randomRecipeStatus.textContent = append ? "Finding more random recipes…" : "Finding random recipes…";

  try {
    const excludedIds = new Set([...getRecipeIds(pantryRecipeResults), ...getRecipeIds(randomRecipeResults)]);
    const meals = new Map();
    for (let attempt = 0; attempt < 3 && meals.size < recipeBatchSize; attempt += 1) {
      const responseBatch = await Promise.all(
        Array.from({ length: recipeBatchSize }, () => fetchJSON("https://www.themealdb.com/api/json/v1/1/random.php")),
      );
      if (requestId !== randomRecipeRequest) return;

      for (const result of responseBatch) {
        const meal = result.meals?.[0];
        const mealId = String(meal?.idMeal || "");
        if (mealId && !excludedIds.has(mealId)) {
          meals.set(mealId, meal);
          excludedIds.add(mealId);
        }
      }
    }
    if (!meals.size) throw new Error("The random recipe service returned no new meals.");

    const recipes = [...meals.values()].map((meal) => ({ meal }));
    for (const { meal } of recipes) recipeDetailsById.set(String(meal.idMeal), meal);
    renderRecipeCards(randomRecipeResults, recipes);

    randomRecipeStatus.textContent = `Showing ${randomRecipeResults.children.length} random recipes with pantry-match scores.`;
    loadMoreButton.textContent = "Find more random recipes";
    loadMoreButton.hidden = false;
    loadMoreButton.disabled = false;
  } catch (error) {
    if (requestId !== randomRecipeRequest) return;
    console.error("Could not load random recipes from TheMealDB.", error);
    randomRecipeStatus.textContent = randomRecipeResults.children.length
      ? "More random recipes couldn't be loaded. Check your internet connection and try again."
      : "Random recipes couldn't be loaded. Check your internet connection and try again.";
    randomRecipeStatus.classList.add("is-error");
    loadMoreButton.textContent = randomRecipeResults.children.length ? "Retry loading more" : "Retry loading recipes";
    loadMoreButton.hidden = false;
    loadMoreButton.disabled = false;
  }
}

for (const results of [pantryRecipeResults, randomRecipeResults]) {
  results.addEventListener("click", (event) => {
    const button = event.target.closest("[data-view-recipe]");
    if (!button) return;
    const meal = recipeDetailsById.get(button.dataset.viewRecipe);
    if (meal) openRecipeDetails(meal);
  });
}

const recipeDialog = document.querySelector("#recipe-dialog");
recipeDialog.addEventListener("click", (event) => {
  if (event.target === recipeDialog || event.target.closest("[data-close-recipe-dialog]")) recipeDialog.close();
});

function activatePage(pageName) {
  const tabName = pageName === "see-recipes" ? "pantry" : pageName;
  const tab = document.querySelector(`[data-page="${tabName}"]`);
  document.querySelectorAll(".nav-tab").forEach((button) => {
    const active = button === tab;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });

  document.querySelectorAll(".page").forEach((page) => {
    const active = page.id === `${pageName}-page`;
    page.hidden = !active;
    page.classList.toggle("is-active", active);
  });
  if (pageName === "recipes") {
    document.querySelector("#pantry-picker").hidden = false;
    document.querySelector("#pantry-inventory").hidden = true;
    updatePantryHeading();
    const addMoreButton = document.querySelector("#add-more-ingredients");
    addMoreButton.innerHTML = `My Pantry <span class="count-badge" id="pantry-button-count">${selectedIngredients.length}</span>`;
    addMoreButton.setAttribute("aria-expanded", "true");
    loadRandomRecipes();
  } else if (pageName === "see-recipes") {
    loadPantryRecipes();
  } else if (pageName === "pantry") {
    const pantryPage = document.querySelector("#pantry-page");
    const manager = document.querySelector(".pantry-manager");
    manager.hidden = false;
    document.querySelector("#custom-recipes-section").hidden = false;
    document.querySelector(".expiration-section").hidden = false;
    document.querySelector("#shopping-section").hidden = false;
  }
}

document.querySelector(".main-nav").addEventListener("click", (event) => {
  const scrollButton = event.target.closest("[data-scroll-target]");
  if (scrollButton) {
    activatePage("pantry");
    document.querySelectorAll(".nav-tab").forEach((button) => {
      const active = button === scrollButton;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
    });
    const targetId = scrollButton.dataset.scrollTarget === "custom-recipes"
      ? "custom-recipes-section"
      : "shopping-section";
    requestAnimationFrame(() => {
      document.querySelector(`#${targetId}`).scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return;
  }

  const tab = event.target.closest("[data-page]");
  if (tab) activatePage(tab.dataset.page);
});

document.querySelector("#add-more-ingredients").addEventListener("click", (event) => {
  const picker = document.querySelector("#pantry-picker");
  const inventory = document.querySelector("#pantry-inventory");
  const openingInventory = inventory.hidden;
  picker.hidden = openingInventory;
  inventory.hidden = !openingInventory;
  updatePantryHeading();
  event.currentTarget.innerHTML = openingInventory
    ? "＋ Add more"
    : `My Pantry <span class="count-badge" id="pantry-button-count">${selectedIngredients.length}</span>`;
  event.currentTarget.setAttribute("aria-expanded", String(!openingInventory));
  if (!openingInventory) {
    document.querySelector("#ingredient-search").value = "";
    renderPantry();
  }
});

document.querySelector("#see-pantry-recipes").addEventListener("click", () => activatePage("see-recipes"));
document.querySelector("#back-to-pantry").addEventListener("click", () => activatePage("pantry"));

pantryInventory.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-shopping]");
  if (addButton) {
    const ingredient = addButton.dataset.addShopping;
    const alreadyListed = shoppingItems.some((item) => item.name.toLowerCase() === ingredient.toLowerCase() && !item.bought);
    if (!alreadyListed) {
      shoppingItems = [...shoppingItems, { name: ingredient, bought: false }];
      save(storageKeys.shopping, shoppingItems);
      renderShoppingList();
    }
    document.querySelector("#pantry-action-feedback").textContent = alreadyListed
      ? `${ingredient} is already on your shopping list.`
      : `${ingredient} added to your shopping list.`;
    return;
  }

  const removeButton = event.target.closest("[data-remove-pantry]");
  if (!removeButton) return;
  const removedIngredient = removeButton.dataset.removePantry;
  selectedIngredients = selectedIngredients.filter((item) => item !== removedIngredient);
  expirationItems = expirationItems.filter((item) => item.ingredient !== removedIngredient);
  save(storageKeys.ingredients, selectedIngredients);
  save(storageKeys.expirations, expirationItems);
  renderPantry(document.querySelector("#ingredient-search").value);
  renderExpirationTracker();
});

ingredientGroups.addEventListener("click", (event) => {
  const categoryButton = event.target.closest("[data-toggle-category]");
  if (categoryButton) {
    const categoryName = categoryButton.closest(".ingredient-group").dataset.category;
    if (expandedIngredientLists.has(categoryName)) expandedIngredientLists.delete(categoryName);
    else expandedIngredientLists.add(categoryName);
    renderPantry(document.querySelector("#ingredient-search").value);
    return;
  }

  const moreButton = event.target.closest("[data-toggle-ingredient-list]");
  if (moreButton) {
    const categoryName = moreButton.closest(".ingredient-group").dataset.category;
    if (expandedIngredientLists.has(categoryName)) expandedIngredientLists.delete(categoryName);
    else expandedIngredientLists.add(categoryName);
    renderPantry(document.querySelector("#ingredient-search").value);
    return;
  }

  const button = event.target.closest("[data-ingredient]");
  if (!button) return;
  const ingredient = button.dataset.ingredient;
  selectedIngredients = selectedIngredients.includes(ingredient)
    ? selectedIngredients.filter((item) => item !== ingredient)
    : [...selectedIngredients, ingredient];
  if (!selectedIngredients.includes(ingredient)) {
    expirationItems = expirationItems.filter((item) => item.ingredient !== ingredient);
    save(storageKeys.expirations, expirationItems);
  }
  save(storageKeys.ingredients, selectedIngredients);
  renderPantry(document.querySelector("#ingredient-search").value);
  renderExpirationTracker();
});

window.addEventListener("resize", updateIngredientOverflow);

document.querySelector("#ingredient-search").addEventListener("input", (event) => renderPantry(event.target.value));

document.querySelector("#new-ingredient").addEventListener("input", (event) => {
  const query = event.target.value;
  renderPantry(query);
});

document.querySelector("#add-ingredient-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#new-ingredient");
  const ingredient = input.value.trim().toLowerCase();
  if (!ingredient) return;

  const categoryIngredients = categories.flatMap((category) => category.items);
  if (!categoryIngredients.includes(ingredient) && !customIngredients.includes(ingredient)) {
    customIngredients = [...customIngredients, ingredient];
    save(storageKeys.customIngredients, customIngredients);
  }
  if (categoryIngredients.includes(ingredient) && !selectedIngredients.includes(ingredient)) {
    selectedIngredients = [...selectedIngredients, ingredient];
    save(storageKeys.ingredients, selectedIngredients);
  }
  input.value = "";
  renderPantry(document.querySelector("#ingredient-search").value);
  renderExpirationTracker();
});

document.querySelector("#custom-recipe-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#custom-recipe-name").value.trim();
  const ingredients = document.querySelector("#custom-recipe-ingredients").value.trim();
  if (!name || !ingredients) return;
  customRecipes = [{ name, ingredients }, ...customRecipes];
  save(storageKeys.customRecipes, customRecipes);
  event.currentTarget.reset();
  renderCustomRecipes();
});

document.querySelector("#custom-recipe-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-recipe]");
  if (!button) return;
  customRecipes.splice(Number(button.dataset.removeRecipe), 1);
  save(storageKeys.customRecipes, customRecipes);
  renderCustomRecipes();
});

document.querySelector("#expiration-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const ingredient = document.querySelector("#expiration-ingredient").value;
  const date = document.querySelector("#expiration-date").value;
  if (!ingredient || !date) return;

  const existing = expirationItems.find((item) => item.ingredient === ingredient);
  if (existing) {
    existing.date = date;
  } else {
    expirationItems = [...expirationItems, { ingredient, date }];
  }
  save(storageKeys.expirations, expirationItems);
  event.currentTarget.reset();
  renderExpirationTracker();
  renderPantry(document.querySelector("#ingredient-search").value);
});

document.querySelector("#expiration-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-expiry]");
  if (!button) return;
  expirationItems = expirationItems.filter((item) => item.ingredient !== button.dataset.removeExpiry);
  save(storageKeys.expirations, expirationItems);
  renderExpirationTracker();
  renderPantry(document.querySelector("#ingredient-search").value);
});

const shoppingInput = document.querySelector("#shopping-item");
const shoppingSuggestions = document.querySelector("#shopping-suggestions");
let shoppingSuggestionIndex = -1;

function getShoppingIngredientSuggestions(query) {
  const normalizedQuery = query.trim().toLowerCase();
  const allIngredients = [...new Set([
    ...categories.flatMap((category) => category.items),
    ...customIngredients,
  ])];
  if (!normalizedQuery) return allIngredients.slice(0, 12);
  return allIngredients
    .filter((ingredient) => ingredient.toLowerCase().startsWith(normalizedQuery))
    .slice(0, 12);
}

function renderShoppingSuggestions() {
  const matches = getShoppingIngredientSuggestions(shoppingInput.value);
  shoppingSuggestionIndex = -1;
  if (!matches.length) {
    shoppingSuggestions.hidden = true;
    shoppingSuggestions.innerHTML = "";
    return;
  }
  shoppingSuggestions.innerHTML = matches.map((ingredient, index) => `
    <button class="shopping-suggestion" type="button" role="option" data-shopping-suggestion="${escapeHTML(ingredient)}" aria-selected="false">${escapeHTML(ingredient)}</button>
  `).join("");
  shoppingSuggestions.hidden = false;
}

shoppingInput.addEventListener("input", renderShoppingSuggestions);

shoppingInput.addEventListener("keydown", (event) => {
  const suggestions = [...shoppingSuggestions.querySelectorAll(".shopping-suggestion")];
  if (shoppingSuggestions.hidden || !suggestions.length) return;
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const direction = event.key === "ArrowDown" ? 1 : -1;
    shoppingSuggestionIndex = (shoppingSuggestionIndex + direction + suggestions.length) % suggestions.length;
    suggestions.forEach((button, index) => {
      button.classList.toggle("is-active", index === shoppingSuggestionIndex);
      button.setAttribute("aria-selected", String(index === shoppingSuggestionIndex));
    });
  } else if (event.key === "Enter" && shoppingSuggestionIndex >= 0) {
    event.preventDefault();
    shoppingInput.value = suggestions[shoppingSuggestionIndex].dataset.shoppingSuggestion;
    shoppingSuggestions.hidden = true;
  } else if (event.key === "Escape") {
    shoppingSuggestions.hidden = true;
  }
});

shoppingSuggestions.addEventListener("mousedown", (event) => {
  const button = event.target.closest("[data-shopping-suggestion]");
  if (!button) return;
  event.preventDefault();
  shoppingInput.value = button.dataset.shoppingSuggestion;
  shoppingSuggestions.hidden = true;
  shoppingInput.focus();
});

document.addEventListener("mousedown", (event) => {
  if (!event.target.closest(".shopping-input-wrap")) {
    shoppingSuggestions.hidden = true;
  }
});

document.querySelector("#shopping-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#shopping-item");
  const name = input.value.trim();
  if (!name) return;
  shoppingItems = [...shoppingItems, { name, bought: false }];
  save(storageKeys.shopping, shoppingItems);
  input.value = "";
  shoppingSuggestions.hidden = true;
  renderShoppingList();
});

document.querySelector("#shopping-list").addEventListener("change", (event) => {
  const checkbox = event.target.closest("[data-shopping-check]");
  if (!checkbox) return;
  shoppingItems[Number(checkbox.dataset.shoppingCheck)].bought = checkbox.checked;
  save(storageKeys.shopping, shoppingItems);
  renderShoppingList();
});

document.querySelector("#shopping-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-shopping]");
  if (!button) return;
  shoppingItems.splice(Number(button.dataset.removeShopping), 1);
  save(storageKeys.shopping, shoppingItems);
  renderShoppingList();
});

document.querySelector("#clear-bought").addEventListener("click", () => {
  const boughtItems = shoppingItems.filter((item) => item.bought);
  const feedback = document.querySelector("#shopping-feedback");
  if (!boughtItems.length) {
    feedback.textContent = "No bought items to move yet.";
    return;
  }

  let movedCount = 0;
  for (const item of boughtItems) {
    const pantryName = getPantryNameForShoppingItem(item.name);
    if (!pantryName) continue;

    if (![...categories.flatMap((category) => category.items), ...customIngredients].includes(pantryName)) {
      customIngredients = [...customIngredients, pantryName];
    }
    if (!selectedIngredients.includes(pantryName)) selectedIngredients = [...selectedIngredients, pantryName];
    movedCount += 1;
  }

  shoppingItems = shoppingItems.filter((item) => !item.bought);
  save(storageKeys.customIngredients, customIngredients);
  save(storageKeys.ingredients, selectedIngredients);
  save(storageKeys.shopping, shoppingItems);
  renderPantry(document.querySelector("#ingredient-search").value);
  renderExpirationTracker();
  renderShoppingList();
  feedback.textContent = `Moved ${movedCount} bought item${movedCount === 1 ? "" : "s"} to your pantry.`;
});

document.querySelector("#load-more-pantry-recipes").addEventListener("click", () => loadNextPantryRecipeBatch(pantryRecipeRequest));
document.querySelector("#refresh-random-recipes").addEventListener("click", loadRandomRecipes);
document.querySelector("#load-more-random-recipes").addEventListener("click", () => loadRandomRecipeBatch(randomRecipeRequest, true));

const themeToggle = document.querySelector("#theme-toggle");
const darkMode = localStorage.getItem(storageKeys.theme) === "dark";
document.body.classList.toggle("dark-mode", darkMode);
themeToggle.setAttribute("aria-pressed", String(darkMode));
themeToggle.innerHTML = `<span aria-hidden="true">${darkMode ? "☀" : "◐"}</span> ${darkMode ? "Light mode" : "Dark mode"}`;
themeToggle.addEventListener("click", () => {
  const enabled = document.body.classList.toggle("dark-mode");
  save(storageKeys.theme, enabled ? "dark" : "light");
  themeToggle.setAttribute("aria-pressed", String(enabled));
  themeToggle.innerHTML = `<span aria-hidden="true">${enabled ? "☀" : "◐"}</span> ${enabled ? "Light mode" : "Dark mode"}`;
});

renderPantry();
renderCustomRecipes();
renderExpirationTracker();
renderShoppingList();