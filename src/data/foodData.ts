export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Recipe {
  name: string;
  servings: string;
  prepTime: string;
  cookTime: string;
  ingredients: string[];
  steps: string[];
  nutrition?: NutritionInfo;
}

export interface FoodItem {
  name: string;
  tips: string;
  cookingMethods: string[];
  storageInfo: string;
  recipes: Recipe[];
}

export interface FoodCategory {
  id: string;
  title: string;
  emoji: string;
  description: string;
  color: string;
  items: FoodItem[];
}

export const foodCategories: FoodCategory[] = [
  {
    id: "vegetables",
    title: "Vegetables & Tubers",
    emoji: "🥬",
    description: "Leafy greens, root vegetables, and tubers — the foundation of healthy cooking.",
    color: "bg-secondary/10",
    items: [
      {
        name: "Spinach",
        tips: "Wash thoroughly, cook briefly to retain nutrients. Wilts quickly — add at the end.",
        cookingMethods: ["Sautéing", "Steaming", "Raw in salads", "Blending into smoothies"],
        storageInfo: "Refrigerate in a damp towel, use within 5 days.",
        recipes: [
          {
            name: "Garlic Sautéed Spinach",
            servings: "2",
            prepTime: "5 min",
            cookTime: "5 min",
            ingredients: ["300g fresh spinach", "3 cloves garlic, minced", "2 tbsp olive oil", "Salt and pepper to taste", "Pinch of red chili flakes"],
            steps: [
              "Wash the spinach thoroughly in cold water and drain well.",
              "Heat olive oil in a large pan over medium heat.",
              "Add the minced garlic and sauté for 30 seconds until fragrant.",
              "Add the spinach in batches, tossing with tongs as it wilts.",
              "Cook for 2 to 3 minutes until fully wilted.",
              "Season with salt, pepper, and chili flakes.",
              "Serve immediately as a side dish."
            ],
          }
        ],
      },
      {
        name: "Potatoes",
        tips: "Don't eat green spots. Boil from cold water for even cooking. Dry after boiling for crispier roasts.",
        cookingMethods: ["Baking", "Boiling", "Frying", "Mashing", "Roasting"],
        storageInfo: "Store in a cool, dark, dry place for weeks.",
        recipes: [
          {
            name: "Crispy Roasted Potatoes",
            servings: "4",
            prepTime: "10 min",
            cookTime: "40 min",
            ingredients: ["1 kg potatoes, cut into chunks", "3 tbsp olive oil", "1 tsp garlic powder", "1 tsp paprika", "Salt and pepper", "Fresh rosemary"],
            steps: [
              "Preheat your oven to 220 degrees Celsius or 425 degrees Fahrenheit.",
              "Cut potatoes into even-sized chunks, about 2 inches each.",
              "Boil the potatoes in salted water for 8 minutes until just tender.",
              "Drain well and let them steam dry in the colander for 2 minutes.",
              "Shake the colander gently to rough up the edges of the potatoes.",
              "Toss with olive oil, garlic powder, paprika, salt, and pepper.",
              "Spread in a single layer on a baking tray.",
              "Roast for 35 to 40 minutes, turning once halfway, until golden and crispy.",
              "Garnish with fresh rosemary and serve hot."
            ],
          },
          {
            name: "Creamy Mashed Potatoes",
            servings: "4",
            prepTime: "10 min",
            cookTime: "20 min",
            ingredients: ["1 kg potatoes, peeled and quartered", "60g butter", "120ml warm milk", "Salt and white pepper", "Chives for garnish"],
            steps: [
              "Place peeled and quartered potatoes in a large pot of cold salted water.",
              "Bring to a boil and cook for 15 to 20 minutes until fork-tender.",
              "Drain the potatoes well and return them to the pot.",
              "Add the butter and let it melt over low heat.",
              "Mash with a potato masher until smooth.",
              "Gradually add the warm milk while mashing until creamy.",
              "Season with salt and white pepper to taste.",
              "Serve topped with chopped chives."
            ],
          }
        ],
      },
      {
        name: "Carrots",
        tips: "Peel before cooking. Cut evenly for uniform cooking. Sweetens when roasted.",
        cookingMethods: ["Roasting", "Steaming", "Boiling", "Raw with dips", "Glazing"],
        storageInfo: "Refrigerate in a bag for 2–3 weeks.",
        recipes: [
          {
            name: "Honey Glazed Carrots",
            servings: "4",
            prepTime: "5 min",
            cookTime: "15 min",
            ingredients: ["500g carrots, peeled and sliced", "2 tbsp butter", "2 tbsp honey", "1 tsp fresh thyme", "Salt to taste"],
            steps: [
              "Peel the carrots and slice them diagonally into half-inch pieces.",
              "Steam or boil the carrots for 5 minutes until just tender.",
              "Drain and set aside.",
              "Melt butter in a large skillet over medium heat.",
              "Add honey and stir until it bubbles.",
              "Add the carrots and toss to coat in the honey butter glaze.",
              "Cook for 5 more minutes, stirring occasionally, until caramelized.",
              "Season with salt and fresh thyme before serving."
            ],
          }
        ],
      },
      {
        name: "Broccoli",
        tips: "Cut into even florets. Don't overcook — should be bright green and tender-crisp.",
        cookingMethods: ["Steaming", "Roasting", "Stir-frying", "Blanching"],
        storageInfo: "Refrigerate, use within a week.",
        recipes: [
          {
            name: "Roasted Broccoli with Parmesan",
            servings: "3",
            prepTime: "5 min",
            cookTime: "20 min",
            ingredients: ["1 large head broccoli", "3 tbsp olive oil", "3 cloves garlic, sliced", "30g grated parmesan", "Lemon juice", "Salt and pepper"],
            steps: [
              "Preheat oven to 200 degrees Celsius or 400 degrees Fahrenheit.",
              "Cut broccoli into even-sized florets.",
              "Toss florets with olive oil, sliced garlic, salt, and pepper.",
              "Spread in a single layer on a baking sheet.",
              "Roast for 18 to 20 minutes until edges are crispy and browned.",
              "Remove from oven and sprinkle with grated parmesan.",
              "Squeeze fresh lemon juice over the top and serve."
            ],
          }
        ],
      },
      {
        name: "Kale",
        tips: "Remove tough stems, massage with oil for raw salads. Hearty enough for soups.",
        cookingMethods: ["Roasting into chips", "Sautéing with garlic", "Adding to soups", "Raw salads"],
        storageInfo: "Store in fridge for up to a week.",
        recipes: [
          {
            name: "Crispy Kale Chips",
            servings: "2",
            prepTime: "10 min",
            cookTime: "15 min",
            ingredients: ["1 bunch kale", "1 tbsp olive oil", "Sea salt", "Optional: nutritional yeast or garlic powder"],
            steps: [
              "Preheat oven to 150 degrees Celsius or 300 degrees Fahrenheit.",
              "Wash kale and dry thoroughly — wet kale will steam, not crisp.",
              "Remove the tough stems and tear leaves into chip-sized pieces.",
              "Toss the pieces with olive oil, massaging it into every leaf.",
              "Spread in a single layer on baking sheets without overlapping.",
              "Bake for 12 to 15 minutes until edges are crispy but not brown.",
              "Sprinkle with sea salt and optional seasonings immediately.",
              "Let cool for 2 minutes — they crisp up further as they cool."
            ]
          }
        ]
      }
    ,
      {
        name: "Sweet Potatoes",
        tips: "Pierce before baking. Roast at high heat for caramelization. Great in both sweet and savory dishes.",
        cookingMethods: ["Baking", "Roasting", "Mashing", "Frying", "Steaming"],
        storageInfo: "Cool, dark place for 1-2 weeks. Don't refrigerate raw.",
        recipes: [
          {
            name: "Baked Sweet Potato with Toppings",
            servings: "4",
            prepTime: "5 min",
            cookTime: "45 min",
            ingredients: [
              "4 medium sweet potatoes",
              "2 tbsp olive oil",
              "Salt and pepper",
              "Butter",
              "Sour cream",
              "Chives",
              "Shredded cheese"
            ],
            steps: [
              "Preheat oven to 200 degrees Celsius or 400 degrees Fahrenheit.",
              "Wash and scrub the sweet potatoes thoroughly.",
              "Pierce each sweet potato several times with a fork.",
              "Rub with olive oil and sprinkle with salt.",
              "Place on a baking sheet lined with foil.",
              "Bake for 40 to 50 minutes until tender when pierced with a knife.",
              "Cut a slit lengthwise and squeeze the ends to open.",
              "Add butter, sour cream, cheese, and chives on top.",
              "Season with salt and pepper and serve immediately."
            ],
          },
          {
            name: "Sweet Potato Fries",
            servings: "4",
            prepTime: "15 min",
            cookTime: "25 min",
            ingredients: [
              "3 large sweet potatoes",
              "3 tbsp olive oil",
              "1 tsp paprika",
              "1 tsp garlic powder",
              "1/2 tsp cayenne pepper",
              "Salt",
              "Cornstarch 2 tbsp"
            ],
            steps: [
              "Preheat oven to 220 degrees Celsius or 425 degrees Fahrenheit.",
              "Peel the sweet potatoes and cut into even sticks about half inch thick.",
              "Soak the cut fries in cold water for 30 minutes to remove excess starch.",
              "Drain and pat completely dry with paper towels.",
              "Toss with cornstarch until lightly coated — this makes them crispy.",
              "Add olive oil, paprika, garlic powder, cayenne, and salt. Toss well.",
              "Spread in a single layer on two baking sheets — do not overcrowd.",
              "Bake for 15 minutes, then flip each fry.",
              "Bake for another 10 minutes until golden and crispy.",
              "Serve immediately with your favorite dipping sauce."
            ],
          },
        ],
      },
    ,
      {
        name: "Bell Peppers",
        tips: "Red peppers are sweeter than green. Remove seeds and white pith. Great raw or cooked.",
        cookingMethods: ["Roasting", "Stuffing", "Grilling", "Sautéing", "Raw in salads"],
        storageInfo: "Refrigerate for 1-2 weeks. Cut peppers use within 3 days.",
        recipes: [
          {
            name: "Stuffed Bell Peppers",
            servings: "4",
            prepTime: "20 min",
            cookTime: "35 min",
            ingredients: [
              "4 bell peppers",
              "500g ground beef or turkey",
              "1 cup cooked rice",
              "1 onion diced",
              "2 cloves garlic",
              "400g canned tomatoes",
              "1 cup shredded cheese",
              "1 tsp Italian seasoning",
              "Salt and pepper"
            ],
            steps: [
              "Preheat oven to 190 degrees Celsius or 375 degrees Fahrenheit.",
              "Cut the tops off the bell peppers and remove seeds and membranes.",
              "Blanch the peppers in boiling water for 3 minutes, then drain upside down.",
              "Brown the ground meat in a skillet over medium-high heat.",
              "Add diced onion and garlic, cook until softened.",
              "Stir in half the canned tomatoes, cooked rice, Italian seasoning, salt, and pepper.",
              "Cook the filling for 5 minutes until well combined.",
              "Stand the peppers upright in a baking dish.",
              "Fill each pepper with the meat and rice mixture.",
              "Pour remaining tomatoes around the base of the peppers.",
              "Top each pepper with shredded cheese.",
              "Cover with foil and bake for 25 minutes.",
              "Remove foil and bake 10 more minutes until cheese is bubbly and golden.",
              "Let rest 5 minutes before serving."
            ],
          },
        ],
      },
    ,
      {
        name: "Zucchini",
        tips: "Don't peel — the skin is nutritious. Salt and drain before frying to remove excess moisture.",
        cookingMethods: ["Grilling", "Spiralizing", "Baking", "Sautéing", "Stuffing"],
        storageInfo: "Refrigerate for up to a week. Don't freeze raw.",
        recipes: [
          {
            name: "Grilled Zucchini",
            servings: "4",
            prepTime: "10 min",
            cookTime: "10 min",
            ingredients: [
              "4 medium zucchini",
              "3 tbsp olive oil",
              "2 cloves garlic minced",
              "1 tsp oregano",
              "Salt and pepper",
              "Lemon juice",
              "Parmesan shavings"
            ],
            steps: [
              "Slice zucchini lengthwise into quarter-inch thick planks.",
              "Mix olive oil, minced garlic, oregano, salt, and pepper in a bowl.",
              "Brush both sides of each zucchini slice with the oil mixture.",
              "Heat a grill or grill pan to medium-high heat.",
              "Grill zucchini for 3 to 4 minutes per side until tender with nice grill marks.",
              "Transfer to a serving platter.",
              "Drizzle with fresh lemon juice.",
              "Top with parmesan shavings and serve."
            ],
          },
          {
            name: "Zucchini Noodles (Zoodles) with Pesto",
            servings: "2",
            prepTime: "10 min",
            cookTime: "5 min",
            ingredients: [
              "3 medium zucchini",
              "3 tbsp basil pesto",
              "Cherry tomatoes halved",
              "Pine nuts",
              "Parmesan",
              "Olive oil",
              "Salt and pepper"
            ],
            steps: [
              "Use a spiralizer to turn zucchini into noodle-shaped strands.",
              "If you don't have a spiralizer, use a vegetable peeler to make ribbons.",
              "Pat the zoodles dry with paper towels — excess moisture makes them soggy.",
              "Heat a drizzle of olive oil in a large pan over medium heat.",
              "Add the zoodles and toss for 2 minutes — don't overcook.",
              "Remove from heat and toss with pesto sauce.",
              "Add halved cherry tomatoes and toss gently.",
              "Serve topped with pine nuts, parmesan shavings, and freshly ground pepper."
            ],
          },
        ],
      },
    ,
      {
        name: "Cauliflower",
        tips: "Cut into even florets for uniform cooking. Can be riced, mashed, or roasted for low-carb alternatives.",
        cookingMethods: ["Roasting", "Steaming", "Ricing", "Mashing", "Making pizza crust"],
        storageInfo: "Refrigerate in an open bag for up to a week.",
        recipes: [
          {
            name: "Roasted Cauliflower Steaks",
            servings: "4",
            prepTime: "10 min",
            cookTime: "25 min",
            ingredients: [
              "1 large cauliflower",
              "3 tbsp olive oil",
              "1 tsp cumin",
              "1 tsp smoked paprika",
              "Salt and pepper",
              "Tahini sauce",
              "Fresh parsley",
              "Lemon"
            ],
            steps: [
              "Preheat oven to 220 degrees Celsius or 425 degrees Fahrenheit.",
              "Remove leaves from cauliflower and trim the stem flat so it sits upright.",
              "Slice the cauliflower from top to bottom into 1-inch thick steaks.",
              "Mix olive oil, cumin, smoked paprika, salt, and pepper.",
              "Brush both sides of each steak generously with the spiced oil.",
              "Place on a lined baking sheet.",
              "Roast for 20 to 25 minutes, flipping halfway, until golden and tender.",
              "Drizzle with tahini sauce and squeeze of lemon.",
              "Garnish with fresh parsley and serve."
            ],
          },
          {
            name: "Cauliflower Rice",
            servings: "4",
            prepTime: "10 min",
            cookTime: "8 min",
            ingredients: [
              "1 large cauliflower",
              "2 tbsp olive oil or butter",
              "1 clove garlic minced",
              "Salt and pepper",
              "Fresh herbs"
            ],
            steps: [
              "Cut cauliflower into florets and remove the thick stems.",
              "Pulse the florets in a food processor until they resemble rice grains.",
              "Don't over-process — you want small pieces, not a paste.",
              "Heat oil or butter in a large skillet over medium heat.",
              "Add garlic and cook for 30 seconds.",
              "Add the cauliflower rice and spread it in an even layer.",
              "Cook for 5 to 8 minutes, stirring occasionally, until tender but not mushy.",
              "Season with salt, pepper, and fresh herbs.",
              "Use as a substitute for rice in any dish."
            ],
          },
        ],
      },
    ,
      {
        name: "Mushrooms",
        tips: "Don't wash — wipe with a damp cloth. Cook in a single layer without crowding for browning. Salt at the end.",
        cookingMethods: ["Sautéing", "Grilling", "Roasting", "Stuffing", "Making soup"],
        storageInfo: "Paper bag in fridge, use within a week.",
        recipes: [
          {
            name: "Garlic Butter Mushrooms",
            servings: "4",
            prepTime: "5 min",
            cookTime: "10 min",
            ingredients: [
              "500g mixed mushrooms",
              "3 tbsp butter",
              "4 cloves garlic minced",
              "Fresh thyme",
              "Salt and pepper",
              "Splash of white wine",
              "Fresh parsley"
            ],
            steps: [
              "Clean mushrooms with a damp cloth and slice them evenly.",
              "Heat a large skillet over high heat until very hot.",
              "Add butter and let it foam.",
              "Add mushrooms in a single layer — do not overcrowd the pan.",
              "Let them cook undisturbed for 3 minutes until golden on the bottom.",
              "Stir and cook for another 2 minutes.",
              "Add minced garlic and thyme, cook for 1 minute.",
              "Deglaze with a splash of white wine and let it evaporate.",
              "Season with salt and pepper — salting at the end prevents them from releasing too much water.",
              "Garnish with fresh parsley and serve as a side or on toast."
            ],
          },
          {
            name: "Cream of Mushroom Soup",
            servings: "4",
            prepTime: "10 min",
            cookTime: "30 min",
            ingredients: [
              "500g mushrooms chopped",
              "1 onion diced",
              "3 cloves garlic",
              "3 tbsp butter",
              "2 tbsp flour",
              "3 cups chicken or vegetable broth",
              "1 cup heavy cream",
              "Fresh thyme",
              "Salt and pepper"
            ],
            steps: [
              "Melt butter in a large pot over medium heat.",
              "Add diced onion and cook until translucent, about 5 minutes.",
              "Add chopped mushrooms and cook for 8 minutes until they release their liquid and brown.",
              "Add minced garlic and thyme, cook for 1 minute.",
              "Sprinkle flour over the mushrooms and stir for 2 minutes to cook the flour.",
              "Gradually pour in the broth while stirring to prevent lumps.",
              "Bring to a boil then reduce heat and simmer for 15 minutes.",
              "Use an immersion blender to partially blend — leave some chunks for texture.",
              "Stir in the heavy cream and heat through without boiling.",
              "Season with salt and pepper.",
              "Serve hot with crusty bread."
            ],
          },
        ],
      },
    ,
      {
        name: "Eggplant (Aubergine)",
        tips: "Salt and drain for 30 minutes to remove bitterness and excess moisture. Acts like a sponge with oil — use less than you think.",
        cookingMethods: ["Grilling", "Roasting", "Frying", "Baking (parmigiana)", "Making baba ganoush"],
        storageInfo: "Room temp 2-3 days. Refrigerate for a week.",
        recipes: [
          {
            name: "Eggplant Parmesan",
            servings: "6",
            prepTime: "30 min",
            cookTime: "40 min",
            ingredients: [
              "2 large eggplants",
              "2 cups marinara sauce",
              "2 cups mozzarella shredded",
              "1 cup parmesan grated",
              "2 eggs beaten",
              "1 cup breadcrumbs",
              "1 cup flour",
              "Oil for frying",
              "Fresh basil",
              "Salt"
            ],
            steps: [
              "Slice eggplants into half-inch rounds.",
              "Salt both sides generously and place in a colander for 30 minutes.",
              "Rinse and pat dry — this removes bitterness.",
              "Set up a breading station: flour, beaten eggs, breadcrumbs.",
              "Coat each slice in flour, then egg, then breadcrumbs.",
              "Fry in oil over medium heat for 2-3 minutes per side until golden.",
              "Drain on paper towels.",
              "Preheat oven to 190 degrees Celsius or 375 degrees Fahrenheit.",
              "Spread a thin layer of marinara in a baking dish.",
              "Layer fried eggplant, marinara, mozzarella, and parmesan.",
              "Repeat layers until all eggplant is used.",
              "Top with remaining cheese.",
              "Bake for 25 to 30 minutes until bubbly and golden.",
              "Let rest 10 minutes, garnish with fresh basil, and serve."
            ],
          },
        ],
      },
    ,
      {
        name: "Asparagus",
        tips: "Snap off woody ends — they break naturally at the right point. Thinner spears are more tender.",
        cookingMethods: ["Grilling", "Roasting", "Steaming", "Sautéing", "Blanching"],
        storageInfo: "Stand upright in water in fridge, like flowers. Use within 3 days.",
        recipes: [
          {
            name: "Roasted Asparagus with Lemon",
            servings: "4",
            prepTime: "5 min",
            cookTime: "12 min",
            ingredients: [
              "1 bunch asparagus about 450g",
              "2 tbsp olive oil",
              "2 cloves garlic minced",
              "Zest and juice of 1 lemon",
              "Salt and pepper",
              "Shaved parmesan"
            ],
            steps: [
              "Preheat oven to 220 degrees Celsius or 425 degrees Fahrenheit.",
              "Snap off the woody ends of each asparagus spear.",
              "Spread asparagus on a baking sheet in a single layer.",
              "Drizzle with olive oil and scatter minced garlic over the top.",
              "Season with salt and pepper.",
              "Roast for 10 to 12 minutes until tender-crisp and slightly charred.",
              "Remove from oven and immediately squeeze lemon juice and scatter lemon zest.",
              "Top with shaved parmesan and serve."
            ],
          },
        ],
      },
    ,
      {
        name: "Corn",
        tips: "Cook as soon as possible after buying — sugar converts to starch quickly. Don't add salt to boiling water, it toughens the kernels.",
        cookingMethods: ["Boiling", "Grilling", "Roasting", "Making polenta", "Creaming"],
        storageInfo: "Use same day if possible. Refrigerate with husks on for 2-3 days.",
        recipes: [
          {
            name: "Mexican Street Corn (Elote)",
            servings: "4",
            prepTime: "10 min",
            cookTime: "15 min",
            ingredients: [
              "4 ears of corn husked",
              "3 tbsp mayonnaise",
              "2 tbsp sour cream",
              "1/2 cup cotija cheese crumbled",
              "1 tsp chili powder",
              "Fresh cilantro",
              "2 limes",
              "Salt"
            ],
            steps: [
              "Preheat a grill or grill pan to medium-high heat.",
              "Grill the corn, turning every few minutes, for 10 to 12 minutes until charred in spots.",
              "Mix mayonnaise and sour cream together in a bowl.",
              "Brush the grilled corn generously with the mayo mixture.",
              "Sprinkle crumbled cotija cheese all over — press gently so it sticks.",
              "Dust with chili powder.",
              "Squeeze lime juice over each ear.",
              "Garnish with fresh cilantro and serve immediately."
            ],
          },
          {
            name: "Creamy Corn Chowder",
            servings: "6",
            prepTime: "15 min",
            cookTime: "30 min",
            ingredients: [
              "6 ears of corn",
              "4 slices bacon diced",
              "1 onion diced",
              "2 potatoes cubed",
              "3 cups chicken broth",
              "1 cup heavy cream",
              "Fresh thyme",
              "Salt and pepper",
              "Chives for garnish"
            ],
            steps: [
              "Cut the kernels off the corn cobs. Scrape the cobs with the back of the knife to extract the milky liquid.",
              "Cook diced bacon in a large pot until crispy. Remove and set aside.",
              "In the bacon fat, sauté diced onion until softened, about 5 minutes.",
              "Add cubed potatoes and chicken broth.",
              "Bring to a boil and simmer for 10 minutes until potatoes are tender.",
              "Add corn kernels and corn milk. Simmer for 10 more minutes.",
              "Remove about 2 cups of the soup and blend until smooth.",
              "Return the blended portion to the pot for a creamy but chunky texture.",
              "Stir in heavy cream and thyme. Heat through.",
              "Season with salt and pepper.",
              "Serve topped with crispy bacon and fresh chives."
            ],
          },
        ],
      },
    ,
      {
        name: "Green Beans",
        tips: "Trim the stem end only — the tail is tender. Blanch and shock for perfect bright green color.",
        cookingMethods: ["Blanching", "Sautéing", "Roasting", "Steaming", "Casserole"],
        storageInfo: "Refrigerate in a bag for up to a week.",
        recipes: [
          {
            name: "Green Bean Almondine",
            servings: "4",
            prepTime: "10 min",
            cookTime: "10 min",
            ingredients: [
              "450g green beans trimmed",
              "3 tbsp butter",
              "1/3 cup sliced almonds",
              "2 cloves garlic minced",
              "Lemon juice",
              "Salt and pepper"
            ],
            steps: [
              "Bring a large pot of salted water to a rolling boil.",
              "Add green beans and cook for 3 to 4 minutes until bright green and tender-crisp.",
              "Drain and immediately plunge into ice water to stop cooking.",
              "Drain again and pat dry.",
              "Melt butter in a large skillet over medium heat.",
              "Add sliced almonds and toast for 2 minutes until golden, stirring constantly.",
              "Add minced garlic and cook for 30 seconds.",
              "Add the green beans and toss to coat in the butter.",
              "Cook for 2 minutes until heated through.",
              "Squeeze lemon juice over the top, season with salt and pepper.",
              "Serve immediately."
            ],
          },
        ],
      },
    ,
      {
        name: "Cabbage",
        tips: "Remove outer leaves. Shred finely for coleslaw, cut into wedges for braising. Very versatile and affordable.",
        cookingMethods: ["Braising", "Stir-frying", "Fermenting (sauerkraut)", "Raw in coleslaw", "Stuffing"],
        storageInfo: "Refrigerate whole for up to 2 months. Cut: 1 week.",
        recipes: [
          {
            name: "Classic Coleslaw",
            servings: "8",
            prepTime: "15 min",
            cookTime: "0 min",
            ingredients: [
              "Half a green cabbage finely shredded",
              "2 carrots grated",
              "1/2 cup mayonnaise",
              "2 tbsp apple cider vinegar",
              "1 tbsp sugar",
              "1 tsp celery seed",
              "Salt and pepper"
            ],
            steps: [
              "Finely shred the cabbage using a sharp knife or mandoline.",
              "Grate the carrots using a box grater.",
              "Combine cabbage and carrots in a large bowl.",
              "In a small bowl, whisk together mayonnaise, apple cider vinegar, sugar, celery seed, salt, and pepper.",
              "Pour the dressing over the cabbage mixture.",
              "Toss well to coat every shred.",
              "Refrigerate for at least 1 hour to let flavors meld.",
              "Toss again before serving as the cabbage releases liquid.",
              "Serve as a side dish with barbecue, sandwiches, or fried chicken."
            ],
          },
        ],
      },
    ],
  },
  {
    id: "fruits",
    title: "Fruits",
    emoji: "🍎",
    description: "Berries, citrus, and tree fruits — nature's desserts and flavor enhancers.",
    color: "bg-primary/10",
    items: [
      {
        name: "Apples",
        tips: "Toss sliced apples in lemon juice to prevent browning. Great in both sweet and savory dishes.",
        cookingMethods: ["Baking", "Sautéing", "Raw", "Making applesauce", "Juicing"],
        storageInfo: "Refrigerate for up to 6 weeks.",
        recipes: [
          {
            name: "Classic Apple Crumble",
            servings: "6",
            prepTime: "15 min",
            cookTime: "35 min",
            ingredients: ["6 apples, peeled and sliced", "100g sugar", "1 tsp cinnamon", "150g flour", "100g cold butter, cubed", "80g brown sugar", "50g oats"],
            steps: [
              "Preheat oven to 180 degrees Celsius or 350 degrees Fahrenheit.",
              "Peel, core, and slice the apples into thin wedges.",
              "Toss apple slices with sugar and cinnamon in a baking dish.",
              "In a bowl, mix flour, brown sugar, and oats for the crumble topping.",
              "Rub cold butter cubes into the flour mixture until it resembles coarse breadcrumbs.",
              "Spread the crumble topping evenly over the apples.",
              "Bake for 35 minutes until the top is golden and apples are bubbling.",
              "Let cool for 10 minutes before serving with cream or ice cream."
            ],
          }
        ],
      },
      {
        name: "Bananas",
        tips: "Overripe bananas are perfect for baking. Freeze peeled bananas for smoothies.",
        cookingMethods: ["Baking (banana bread)", "Smoothies", "Caramelizing", "Raw"],
        storageInfo: "Room temperature; refrigerate when ripe.",
        recipes: [
          {
            name: "Banana Bread",
            servings: "8 slices",
            prepTime: "10 min",
            cookTime: "60 min",
            ingredients: ["3 ripe bananas", "80g melted butter", "150g sugar", "1 egg", "1 tsp vanilla", "200g flour", "1 tsp baking soda", "Pinch of salt"],
            steps: [
              "Preheat oven to 175 degrees Celsius or 350 degrees Fahrenheit.",
              "Mash the ripe bananas in a bowl with a fork until smooth.",
              "Mix in the melted butter.",
              "Add sugar, beaten egg, and vanilla extract. Stir well.",
              "Sprinkle in baking soda and salt, then fold in the flour until just combined.",
              "Pour the batter into a greased loaf pan.",
              "Bake for 55 to 60 minutes until a toothpick inserted comes out clean.",
              "Cool in the pan for 10 minutes, then turn out onto a wire rack."
            ],
          }
        ],
      },
      {
        name: "Blueberries",
        tips: "Don't wash until ready to eat. Frozen berries work great in baking and smoothies.",
        cookingMethods: ["Raw", "Baking into muffins", "Making compote", "Smoothies"],
        storageInfo: "Refrigerate 1–2 weeks; freeze for months.",
        recipes: [
          {
            name: "Blueberry Muffins",
            servings: "12",
            prepTime: "10 min",
            cookTime: "25 min",
            ingredients: ["250g flour", "150g sugar", "2 tsp baking powder", "1 egg", "120ml milk", "80g melted butter", "200g blueberries", "1 tsp vanilla"],
            steps: [
              "Preheat oven to 190 degrees Celsius or 375 degrees Fahrenheit.",
              "Mix flour, sugar, and baking powder in a large bowl.",
              "In another bowl, whisk egg, milk, melted butter, and vanilla.",
              "Pour the wet ingredients into the dry and stir until just combined.",
              "Gently fold in the blueberries. Do not overmix.",
              "Divide batter into 12 lined muffin cups.",
              "Bake for 22 to 25 minutes until golden and a toothpick comes out clean.",
              "Cool in the pan for 5 minutes before transferring to a wire rack."
            ],
          }
        ],
      },
      {
        name: "Lemons",
        tips: "Roll before juicing for more juice. Zest adds intense flavor to dishes.",
        cookingMethods: ["Juicing", "Zesting", "Marinating", "Dressings", "Baking"],
        storageInfo: "Room temp 1 week, fridge up to a month.",
        recipes: [
          {
            name: "Classic Lemonade",
            servings: "4",
            prepTime: "10 min",
            cookTime: "0 min",
            ingredients: ["4 large lemons", "100g sugar", "1 liter cold water", "Ice cubes", "Mint leaves for garnish"],
            steps: [
              "Roll the lemons on the counter pressing down to loosen the juice.",
              "Cut each lemon in half and juice them. You need about 200ml of juice.",
              "In a pitcher, dissolve sugar in 200ml of warm water by stirring well.",
              "Add the lemon juice to the sugar water.",
              "Pour in the remaining cold water and stir to combine.",
              "Taste and adjust sweetness by adding more sugar or lemon.",
              "Fill glasses with ice and pour the lemonade.",
              "Garnish with mint leaves and a lemon slice."
            ],
          }
        ],
      },
      {
        name: "Mangoes",
        tips: "Cut along the flat pit. Ripe when slightly soft and fragrant at the stem.",
        cookingMethods: ["Raw", "Smoothies", "Salsa", "Grilling", "Drying"],
        storageInfo: "Ripen at room temp, then refrigerate.",
        recipes: [
          {
            name: "Mango Smoothie Bowl",
            servings: "1",
            prepTime: "5 min",
            cookTime: "0 min",
            ingredients: ["1 ripe mango, frozen chunks", "1 banana, frozen", "60ml milk or yogurt", "Toppings: granola, coconut flakes, chia seeds, sliced fruit"],
            steps: [
              "Peel and chop the mango and banana, then freeze for at least 2 hours.",
              "Place the frozen fruit in a blender with the milk or yogurt.",
              "Blend until thick and smooth — it should be thicker than a smoothie.",
              "Add a splash more liquid if needed, but keep it thick.",
              "Pour into a bowl.",
              "Arrange toppings in rows: granola, coconut flakes, chia seeds, and fresh fruit.",
              "Serve immediately and eat with a spoon."
            ],
          }
        ],
      }
    ,
      {
        name: "Strawberries",
        tips: "Don't hull until ready to use. Wash gently and briefly. Room temperature berries have the best flavor.",
        cookingMethods: ["Raw", "Making jam", "Baking", "Dipping in chocolate", "Freezing for smoothies"],
        storageInfo: "Refrigerate unwashed for 3-5 days.",
        recipes: [
          {
            name: "Strawberry Shortcake",
            servings: "6",
            prepTime: "20 min",
            cookTime: "15 min",
            ingredients: [
              "500g strawberries hulled and sliced",
              "3 tbsp sugar for berries",
              "2 cups flour",
              "1/3 cup sugar for biscuits",
              "1 tbsp baking powder",
              "1/2 cup cold butter cubed",
              "3/4 cup milk",
              "1 egg",
              "Whipped cream"
            ],
            steps: [
              "Toss sliced strawberries with 3 tablespoons of sugar and let sit for 30 minutes to create a syrup.",
              "Preheat oven to 220 degrees Celsius or 425 degrees Fahrenheit.",
              "Mix flour, sugar for biscuits, and baking powder in a bowl.",
              "Cut in the cold butter using a pastry cutter or your fingers until mixture resembles coarse crumbs.",
              "Mix milk and egg, then stir into the flour mixture until just combined.",
              "Drop large spoonfuls onto a baking sheet to form 6 biscuits.",
              "Bake for 12 to 15 minutes until golden brown on top.",
              "Let biscuits cool slightly, then split each one horizontally.",
              "Spoon macerated strawberries and their juices onto the bottom half.",
              "Add a generous dollop of whipped cream.",
              "Place the top half on and add more berries and cream.",
              "Serve immediately."
            ],
          },
          {
            name: "Strawberry Jam",
            servings: "3 jars",
            prepTime: "15 min",
            cookTime: "25 min",
            ingredients: [
              "1 kg strawberries",
              "700g sugar",
              "Juice of 2 lemons",
              "1 packet pectin (optional for firmer set)"
            ],
            steps: [
              "Wash, hull, and roughly chop the strawberries.",
              "Place a small plate in the freezer for testing later.",
              "Add strawberries to a large heavy-bottomed pot with sugar and lemon juice.",
              "Stir over low heat until the sugar dissolves completely.",
              "Increase heat and bring to a rolling boil.",
              "Boil vigorously for 15 to 20 minutes, stirring frequently to prevent burning.",
              "Skim off any foam that rises to the surface.",
              "Test for set: drop a small amount on the frozen plate, wait 30 seconds, then push with your finger. If it wrinkles, it's ready.",
              "If not set, boil for 5 more minutes and test again.",
              "Pour into sterilized jars, leaving a quarter inch of headspace.",
              "Seal immediately. The lids will pop as they cool, indicating a good seal.",
              "Store unopened for up to a year. Refrigerate after opening."
            ],
          },
        ],
      },
    ,
      {
        name: "Peaches",
        tips: "Blanch to peel easily. Freestone varieties are easier to pit. Ripe when fragrant and yields to gentle pressure.",
        cookingMethods: ["Grilling", "Baking", "Making cobbler", "Poaching", "Raw in salads"],
        storageInfo: "Ripen at room temp. Refrigerate ripe peaches for 3-5 days.",
        recipes: [
          {
            name: "Peach Cobbler",
            servings: "8",
            prepTime: "15 min",
            cookTime: "45 min",
            ingredients: [
              "6 large peaches sliced",
              "1 cup sugar divided",
              "1 cup flour",
              "1 cup milk",
              "1/2 cup melted butter",
              "1 tbsp baking powder",
              "1 tsp cinnamon",
              "1 tsp vanilla",
              "Pinch of salt"
            ],
            steps: [
              "Preheat oven to 180 degrees Celsius or 350 degrees Fahrenheit.",
              "Pour melted butter into a 9x13 inch baking dish.",
              "Mix flour, half the sugar, baking powder, salt, milk, and vanilla to make a smooth batter.",
              "Pour the batter over the butter in the dish — do not stir.",
              "Toss peach slices with remaining sugar and cinnamon.",
              "Scatter the peaches over the batter — do not stir.",
              "The batter will rise up around the peaches as it bakes.",
              "Bake for 40 to 45 minutes until golden brown and bubbly.",
              "Let cool for 10 minutes before serving.",
              "Serve warm with vanilla ice cream or whipped cream."
            ],
          },
        ],
      },
    ,
      {
        name: "Pineapple",
        tips: "Pull a leaf from the crown — if it comes out easily, it's ripe. Cut off top, bottom, then peel sides.",
        cookingMethods: ["Grilling", "Baking", "Juicing", "Raw", "Making upside-down cake"],
        storageInfo: "Room temp 2-3 days. Cut: refrigerate for 5 days.",
        recipes: [
          {
            name: "Grilled Pineapple with Cinnamon",
            servings: "4",
            prepTime: "10 min",
            cookTime: "10 min",
            ingredients: [
              "1 ripe pineapple",
              "2 tbsp brown sugar",
              "1 tsp cinnamon",
              "2 tbsp melted butter",
              "Vanilla ice cream for serving"
            ],
            steps: [
              "Peel the pineapple: cut off top and bottom, stand upright, and slice off the skin.",
              "Cut into 1-inch thick rings and remove the core from each ring.",
              "Mix melted butter, brown sugar, and cinnamon in a bowl.",
              "Brush both sides of each pineapple ring with the cinnamon butter.",
              "Heat a grill or grill pan to medium-high heat.",
              "Grill pineapple rings for 3 to 4 minutes per side until caramelized grill marks appear.",
              "The sugar will caramelize and create beautiful dark marks.",
              "Serve warm with a scoop of vanilla ice cream."
            ],
          },
          {
            name: "Pineapple Upside-Down Cake",
            servings: "8",
            prepTime: "15 min",
            cookTime: "45 min",
            ingredients: [
              "1 can pineapple rings drained",
              "Maraschino cherries",
              "1/3 cup butter",
              "2/3 cup brown sugar",
              "1.5 cups flour",
              "3/4 cup sugar",
              "2 eggs",
              "1/2 cup milk",
              "1/3 cup oil",
              "2 tsp baking powder",
              "1 tsp vanilla"
            ],
            steps: [
              "Preheat oven to 180 degrees Celsius or 350 degrees Fahrenheit.",
              "Melt butter in a 10-inch cast iron skillet or round cake pan.",
              "Sprinkle brown sugar evenly over the melted butter.",
              "Arrange pineapple rings in a single layer over the brown sugar.",
              "Place a cherry in the center of each pineapple ring.",
              "In a bowl, mix flour, sugar, and baking powder.",
              "In another bowl, whisk eggs, milk, oil, and vanilla.",
              "Combine wet and dry ingredients until just mixed.",
              "Pour batter carefully over the pineapple arrangement.",
              "Bake for 40 to 45 minutes until a toothpick comes out clean.",
              "Let cool in pan for 5 minutes only.",
              "Place a serving plate over the pan and flip quickly.",
              "The caramelized pineapple layer is now on top. Serve warm."
            ],
          },
        ],
      },
    ,
      {
        name: "Watermelon",
        tips: "Knock on it — a deep hollow sound means ripe. Yellow spot on bottom indicates where it sat and ripened.",
        cookingMethods: ["Raw", "Juicing", "Grilling", "Making salads", "Freezing into popsicles"],
        storageInfo: "Whole: room temp for a week. Cut: refrigerate 3-5 days.",
        recipes: [
          {
            name: "Watermelon Feta Salad",
            servings: "4",
            prepTime: "15 min",
            cookTime: "0 min",
            ingredients: [
              "4 cups watermelon cubed",
              "150g feta cheese crumbled",
              "1/2 red onion thinly sliced",
              "Fresh mint leaves",
              "2 tbsp olive oil",
              "1 tbsp balsamic vinegar",
              "Salt and pepper"
            ],
            steps: [
              "Cut the watermelon into bite-sized cubes, removing seeds.",
              "Spread the watermelon on a serving platter.",
              "Scatter crumbled feta cheese over the watermelon.",
              "Add thinly sliced red onion.",
              "Tear fresh mint leaves and scatter on top.",
              "Drizzle with olive oil and balsamic vinegar.",
              "Season with a pinch of salt and freshly ground pepper.",
              "Serve immediately — this salad doesn't keep well."
            ],
          },
        ],
      },
    ,
      {
        name: "Avocado",
        tips: "Ripe when it yields to gentle pressure. Squeeze lemon or lime to prevent browning. The pit doesn't prevent browning — that's a myth.",
        cookingMethods: ["Raw (guacamole)", "On toast", "In smoothies", "In sushi", "Baking eggs in"],
        storageInfo: "Ripen at room temp. Once ripe, refrigerate for 2-3 days.",
        recipes: [
          {
            name: "Classic Guacamole",
            servings: "4",
            prepTime: "10 min",
            cookTime: "0 min",
            ingredients: [
              "3 ripe avocados",
              "1 lime juiced",
              "1/2 red onion finely diced",
              "1 jalapeno seeded and minced",
              "2 tbsp fresh cilantro chopped",
              "1 tomato diced",
              "Salt and pepper",
              "Pinch of cumin"
            ],
            steps: [
              "Cut avocados in half, remove pit, and scoop flesh into a bowl.",
              "Add lime juice immediately to prevent browning.",
              "Mash with a fork to your desired consistency — chunky or smooth.",
              "Fold in the diced red onion, minced jalapeno, and chopped cilantro.",
              "Add diced tomato and gently fold in.",
              "Season with salt, pepper, and a pinch of cumin.",
              "Taste and adjust lime juice and salt.",
              "Serve immediately with tortilla chips.",
              "Press plastic wrap directly onto the surface if storing to prevent browning."
            ],
          },
          {
            name: "Avocado Toast",
            servings: "2",
            prepTime: "5 min",
            cookTime: "3 min",
            ingredients: [
              "2 slices sourdough bread",
              "1 ripe avocado",
              "Red pepper flakes",
              "Flaky sea salt",
              "Lemon juice",
              "Everything bagel seasoning",
              "Optional: poached egg, cherry tomatoes, microgreens"
            ],
            steps: [
              "Toast the sourdough bread until golden and crispy.",
              "Cut the avocado in half and remove the pit.",
              "Scoop the flesh onto the toast.",
              "Mash with a fork, leaving it slightly chunky.",
              "Squeeze fresh lemon juice over the avocado.",
              "Sprinkle with flaky sea salt and red pepper flakes.",
              "Add everything bagel seasoning if desired.",
              "Top with a poached egg, halved cherry tomatoes, or microgreens for extra nutrition.",
              "Eat immediately while the toast is still warm."
            ]
          },
        ]
      },
    ,
      {
        name: "Grapes",
        tips: "Wash right before eating. Frozen grapes make a refreshing snack. Green grapes are tangier, red are sweeter.",
        cookingMethods: ["Raw", "Roasting", "Making jam", "Wine making", "Freezing"],
        storageInfo: "Refrigerate in original packaging for 1-2 weeks.",
        recipes: [
          {
            name: "Roasted Grapes with Brie",
            servings: "4",
            prepTime: "5 min",
            cookTime: "20 min",
            ingredients: [
              "2 cups red grapes on stems",
              "1 wheel of brie cheese",
              "2 tbsp honey",
              "1 tbsp olive oil",
              "Fresh rosemary",
              "Crusty bread or crackers"
            ],
            steps: [
              "Preheat oven to 200 degrees Celsius or 400 degrees Fahrenheit.",
              "Place the brie wheel in the center of an oven-safe dish.",
              "Scatter grape clusters around the brie.",
              "Drizzle everything with olive oil and honey.",
              "Tuck sprigs of rosemary among the grapes.",
              "Bake for 15 to 20 minutes until the grapes burst and the brie is soft and melty.",
              "Drizzle with more honey if desired.",
              "Serve immediately with crusty bread or crackers for dipping into the warm brie."
            ],
          },
        ],
      },
    ,
      {
        name: "Coconut",
        tips: "Shake to check for water inside — more water means fresher. Pierce eyes to drain before cracking.",
        cookingMethods: ["Shredding", "Making milk/cream", "Baking", "Toasting", "Curry base"],
        storageInfo: "Whole: room temp 1-2 months. Opened: fridge 1 week.",
        recipes: [
          {
            name: "Coconut Ladoo (Indian Sweet)",
            servings: "20 pieces",
            prepTime: "10 min",
            cookTime: "15 min",
            ingredients: [
              "2 cups desiccated coconut",
              "1 can condensed milk (400ml)",
              "1/2 tsp cardamom powder",
              "2 tbsp ghee",
              "Chopped pistachios for garnish"
            ],
            steps: [
              "Heat ghee in a heavy-bottomed pan over medium-low heat.",
              "Add desiccated coconut and roast for 3 minutes, stirring constantly.",
              "Pour in the condensed milk and mix well.",
              "Add cardamom powder and stir to combine.",
              "Cook on low heat, stirring continuously, for 8 to 10 minutes.",
              "The mixture is ready when it thickens and starts leaving the sides of the pan.",
              "Let it cool until comfortable to handle but still warm.",
              "Grease your palms with a tiny bit of ghee.",
              "Take small portions and roll into smooth round balls.",
              "Press a chopped pistachio piece on top of each ladoo.",
              "Let them cool completely on a plate.",
              "Store in an airtight container for up to 2 weeks."
            ],
          },
        ],
      },
    ],
  },
  {
    id: "grains",
    title: "Grains & Cereals",
    emoji: "🌾",
    description: "Rice, wheat, oats, and more — the world's essential staples.",
    color: "bg-accent/30",
    items: [
      {
        name: "Rice",
        tips: "Rinse until water runs clear. Use 1:2 ratio for white rice, 1:2.5 for brown. Let rest 10 min after cooking.",
        cookingMethods: ["Boiling", "Steaming", "Stir-frying (fried rice)", "Risotto", "Rice pudding"],
        storageInfo: "Dry rice lasts years. Cooked rice: fridge 4 days.",
        recipes: [
          {
            name: "Perfect Steamed Rice",
            servings: "4",
            prepTime: "5 min",
            cookTime: "20 min",
            ingredients: ["300g long-grain white rice", "600ml water", "1 tsp salt", "1 tsp butter or oil (optional)"],
            steps: [
              "Place rice in a fine mesh strainer and rinse under cold running water until the water runs clear.",
              "Add the rinsed rice to a pot with 600ml of water.",
              "Add salt and butter if using.",
              "Bring to a boil over high heat without the lid.",
              "Once boiling, reduce heat to the lowest setting and cover with a tight-fitting lid.",
              "Cook for 15 minutes without lifting the lid.",
              "Remove from heat and let the rice rest, covered, for 10 minutes.",
              "Fluff gently with a fork and serve."
            ],
          }
        ],
      },
      {
        name: "Oats",
        tips: "Steel-cut takes 20–30 min, rolled oats 5 min. Toast in a dry pan for nuttier flavor.",
        cookingMethods: ["Porridge", "Overnight oats", "Baking", "Granola", "Smoothies"],
        storageInfo: "Airtight container, cool place, 6+ months.",
        recipes: [
          {
            name: "Overnight Oats",
            servings: "1",
            prepTime: "5 min",
            cookTime: "0 min (overnight rest)",
            ingredients: ["50g rolled oats", "120ml milk", "60g yogurt", "1 tbsp chia seeds", "1 tbsp honey", "Fresh berries and nuts for topping"],
            steps: [
              "Add rolled oats to a jar or container.",
              "Pour in the milk and add the yogurt.",
              "Add chia seeds and honey. Stir everything together.",
              "Seal the jar and refrigerate overnight or for at least 6 hours.",
              "In the morning, stir the oats — they will have thickened.",
              "Add a splash of milk if too thick.",
              "Top with fresh berries, nuts, and a drizzle of honey.",
              "Eat cold or microwave for 1 to 2 minutes if you prefer warm oats."
            ],
          }
        ],
      },
      {
        name: "Quinoa",
        tips: "Rinse to remove bitter saponins. Fluffs when the germ spiral separates. 1:2 water ratio.",
        cookingMethods: ["Boiling", "Salads", "Stir-frying", "As a rice substitute"],
        storageInfo: "Dry: pantry 2–3 years. Cooked: fridge 5 days.",
        recipes: [
          {
            name: "Quinoa Salad",
            servings: "4",
            prepTime: "10 min",
            cookTime: "15 min",
            ingredients: ["200g quinoa", "1 cucumber, diced", "1 bell pepper, diced", "Cherry tomatoes, halved", "Fresh parsley", "Lemon juice", "3 tbsp olive oil", "Salt and pepper"],
            steps: [
              "Rinse quinoa thoroughly under cold water for 1 minute.",
              "Cook quinoa in 400ml of water — bring to a boil, reduce heat, cover, and simmer for 15 minutes.",
              "Remove from heat and let sit covered for 5 minutes, then fluff with a fork.",
              "Spread the cooked quinoa on a tray to cool quickly.",
              "While quinoa cools, dice the cucumber, bell pepper, and halve the tomatoes.",
              "Chop the fresh parsley.",
              "Combine cooled quinoa with all the vegetables in a large bowl.",
              "Dress with olive oil, lemon juice, salt, and pepper. Toss and serve."
            ],
          }
        ],
      },
      {
        name: "Pasta",
        tips: "Cook in plenty of salted water. Save pasta water — the starch thickens sauces beautifully.",
        cookingMethods: ["Boiling", "Baking (lasagna)", "Stir-frying", "Cold salads"],
        storageInfo: "Dry pasta lasts 1–2 years. Fresh: fridge 2–3 days.",
        recipes: [
          {
            name: "Spaghetti Aglio e Olio",
            servings: "4",
            prepTime: "5 min",
            cookTime: "15 min",
            ingredients: ["400g spaghetti", "6 cloves garlic, thinly sliced", "80ml extra virgin olive oil", "1 tsp red chili flakes", "Fresh parsley, chopped", "Salt", "Grated parmesan (optional)"],
            steps: [
              "Bring a large pot of salted water to a boil.",
              "Cook spaghetti according to package directions until al dente. Reserve 1 cup of pasta water before draining.",
              "While pasta cooks, heat olive oil in a large pan over medium-low heat.",
              "Add sliced garlic and chili flakes. Cook slowly for 2 to 3 minutes until garlic is golden, not brown.",
              "Drain the pasta and add it directly to the garlic oil pan.",
              "Toss the pasta in the oil, adding splashes of reserved pasta water to create a light sauce.",
              "Add chopped parsley and toss again.",
              "Serve immediately with grated parmesan if desired."
            ],
          }
        ],
      },
      {
        name: "Bread",
        tips: "Stale bread makes great croutons and breadcrumbs. Toast revives day-old bread.",
        cookingMethods: ["Toasting", "Making sandwiches", "French toast", "Croutons", "Bread pudding"],
        storageInfo: "Room temp 3–5 days. Freeze for months.",
        recipes: [
          {
            name: "French Toast",
            servings: "4",
            prepTime: "5 min",
            cookTime: "10 min",
            ingredients: ["8 slices thick bread", "3 eggs", "120ml milk", "1 tsp cinnamon", "1 tsp vanilla extract", "Butter for cooking", "Maple syrup and berries for serving"],
            steps: [
              "Whisk eggs, milk, cinnamon, and vanilla extract in a shallow bowl.",
              "Heat a knob of butter in a non-stick pan over medium heat.",
              "Dip each bread slice into the egg mixture, coating both sides.",
              "Let excess drip off — do not soak too long.",
              "Place in the hot pan and cook for 2 to 3 minutes per side until golden brown.",
              "Repeat with remaining slices, adding more butter as needed.",
              "Stack on plates and serve with maple syrup, fresh berries, and powdered sugar."
            ],
          }
        ],
      }
    ,
      {
        name: "Bread (Wheat Flour)",
        tips: "Knead until smooth and elastic. Yeast needs warm (not hot) water. Let dough rise in a warm draft-free spot.",
        cookingMethods: ["Baking", "Making flatbreads", "Toasting", "French toast", "Bread pudding"],
        storageInfo: "Room temp 3-4 days. Freeze sliced for months.",
        recipes: [
          {
            name: "Simple Homemade Bread",
            servings: "1 loaf",
            prepTime: "20 min + rising",
            cookTime: "30 min",
            ingredients: [
              "500g bread flour",
              "7g instant yeast",
              "10g salt",
              "320ml warm water",
              "1 tbsp olive oil",
              "1 tsp sugar"
            ],
            steps: [
              "Dissolve sugar in warm water (about 37 degrees Celsius). Sprinkle yeast on top and wait 5 minutes until foamy.",
              "In a large bowl, mix flour and salt.",
              "Add the yeast water and olive oil to the flour.",
              "Mix until a shaggy dough forms.",
              "Turn out onto a floured surface and knead for 10 minutes until smooth and elastic.",
              "The dough should spring back when poked.",
              "Place in a lightly oiled bowl, cover with a damp cloth.",
              "Let rise in a warm place for 1 hour until doubled in size.",
              "Punch down the dough to release air bubbles.",
              "Shape into a loaf and place in a greased loaf pan.",
              "Cover and let rise again for 30 minutes.",
              "Preheat oven to 200 degrees Celsius or 400 degrees Fahrenheit.",
              "Slash the top with a sharp knife.",
              "Bake for 25 to 30 minutes until golden and sounds hollow when tapped on the bottom.",
              "Cool on a wire rack for 15 minutes before slicing."
            ],
          },
          {
            name: "French Toast",
            servings: "4",
            prepTime: "10 min",
            cookTime: "15 min",
            ingredients: [
              "8 thick slices bread (brioche or challah)",
              "4 eggs",
              "1 cup milk",
              "2 tbsp sugar",
              "1 tsp vanilla extract",
              "1 tsp cinnamon",
              "2 tbsp butter",
              "Maple syrup and berries for serving"
            ],
            steps: [
              "Whisk together eggs, milk, sugar, vanilla, and cinnamon in a shallow dish.",
              "Heat a large skillet or griddle over medium heat.",
              "Add a tablespoon of butter and let it melt.",
              "Dip each bread slice into the egg mixture, letting it soak for 10 seconds per side.",
              "Don't over-soak or the bread will fall apart.",
              "Place the soaked bread on the hot skillet.",
              "Cook for 2 to 3 minutes until golden brown on the bottom.",
              "Flip and cook the other side until golden.",
              "Repeat with remaining bread, adding more butter as needed.",
              "Serve stacked with maple syrup, fresh berries, and a dusting of powdered sugar."
            ],
          },
        ],
      },
    ,
      {
        name: "Pasta",
        tips: "Salt the water generously. Cook al dente — start checking 2 minutes before package time. Save pasta water for sauces.",
        cookingMethods: ["Boiling", "Baking (lasagna)", "Stir-frying", "Making fresh pasta", "Cold salads"],
        storageInfo: "Dry: pantry for years. Fresh: fridge 2-3 days. Cooked: fridge 5 days.",
        recipes: [
          {
            name: "Spaghetti Carbonara",
            servings: "4",
            prepTime: "10 min",
            cookTime: "15 min",
            ingredients: [
              "400g spaghetti",
              "200g guanciale or pancetta diced",
              "4 egg yolks",
              "1 whole egg",
              "100g pecorino romano grated",
              "50g parmesan grated",
              "Black pepper"
            ],
            steps: [
              "Bring a large pot of heavily salted water to a boil.",
              "Cook spaghetti according to package directions until al dente.",
              "While pasta cooks, fry diced guanciale in a large cold pan — starting cold renders the fat properly.",
              "Cook on medium heat for 8 minutes until crispy and golden.",
              "In a bowl, whisk together egg yolks, whole egg, grated pecorino, and parmesan.",
              "Add generous black pepper to the egg mixture.",
              "When pasta is done, reserve 1 cup of pasta water before draining.",
              "Add the drained pasta to the pan with the guanciale. Remove pan from heat.",
              "Quickly pour the egg and cheese mixture over the hot pasta.",
              "Toss vigorously for 2 minutes — the residual heat cooks the eggs into a creamy sauce.",
              "Add splashes of pasta water as needed to reach a silky consistency.",
              "Never let the pan get too hot or the eggs will scramble.",
              "Serve immediately with extra pecorino and black pepper."
            ],
          },
          {
            name: "Classic Lasagna",
            servings: "8",
            prepTime: "30 min",
            cookTime: "60 min",
            ingredients: [
              "12 lasagna sheets",
              "500g ground beef",
              "500g ricotta",
              "400g mozzarella shredded",
              "100g parmesan grated",
              "700ml marinara sauce",
              "1 egg",
              "Fresh basil",
              "1 onion diced",
              "3 cloves garlic",
              "Salt and pepper"
            ],
            steps: [
              "Brown ground beef with diced onion and garlic in a large skillet.",
              "Season with salt and pepper, then mix in marinara sauce. Simmer 15 minutes.",
              "In a bowl, mix ricotta, egg, half the parmesan, and chopped basil.",
              "Preheat oven to 190 degrees Celsius or 375 degrees Fahrenheit.",
              "Spread a thin layer of meat sauce in the bottom of a 9x13 baking dish.",
              "Lay 4 lasagna sheets over the sauce.",
              "Spread half the ricotta mixture over the pasta.",
              "Add a third of the remaining meat sauce.",
              "Sprinkle with mozzarella.",
              "Repeat the layers: pasta, ricotta, meat sauce, mozzarella.",
              "Top with final pasta sheets, remaining sauce, and all remaining cheese.",
              "Cover tightly with foil.",
              "Bake for 40 minutes covered.",
              "Remove foil and bake 15 more minutes until bubbly and golden.",
              "Let rest for 15 minutes before cutting — this helps it hold together."
            ],
          },
        ],
      },
    ,
      {
        name: "Barley",
        tips: "Pearl barley is faster to cook than hulled. Toast before cooking for nutty flavor. Great in soups and risottos.",
        cookingMethods: ["Boiling", "Making risotto", "Soups", "Salads", "Porridge"],
        storageInfo: "Dry: pantry 1 year. Cooked: fridge 3-5 days.",
        recipes: [
          {
            name: "Mushroom Barley Soup",
            servings: "6",
            prepTime: "15 min",
            cookTime: "45 min",
            ingredients: [
              "1 cup pearl barley",
              "300g mushrooms sliced",
              "2 carrots diced",
              "2 celery stalks diced",
              "1 onion diced",
              "3 cloves garlic",
              "6 cups beef or vegetable broth",
              "2 tbsp butter",
              "Fresh thyme",
              "Salt and pepper",
              "Fresh parsley"
            ],
            steps: [
              "Rinse barley under cold water.",
              "Melt butter in a large pot over medium heat.",
              "Add onion, carrots, and celery. Cook for 5 minutes until softened.",
              "Add sliced mushrooms and cook for 5 minutes until they release their liquid.",
              "Add garlic and thyme, cook for 1 minute.",
              "Add barley and stir to toast for 2 minutes.",
              "Pour in the broth and bring to a boil.",
              "Reduce heat and simmer, covered, for 35 to 40 minutes until barley is tender.",
              "Season with salt and pepper.",
              "The soup will thicken as it sits — add more broth when reheating.",
              "Serve garnished with fresh parsley."
            ],
          },
        ],
      },
    ,
      {
        name: "Cornmeal / Polenta",
        tips: "Stir constantly to prevent lumps. Use a 4:1 water to cornmeal ratio. Can be served creamy or cooled and grilled.",
        cookingMethods: ["Boiling into polenta", "Grilling", "Baking", "Frying", "Making cornbread"],
        storageInfo: "Dry: pantry 1 year. Cooked: fridge 5 days.",
        recipes: [
          {
            name: "Creamy Polenta",
            servings: "4",
            prepTime: "5 min",
            cookTime: "30 min",
            ingredients: [
              "1 cup cornmeal/polenta",
              "4 cups water or broth",
              "2 tbsp butter",
              "1/2 cup parmesan grated",
              "Salt and pepper",
              "Optional: mascarpone cheese"
            ],
            steps: [
              "Bring 4 cups of water or broth to a boil in a heavy-bottomed saucepan.",
              "Add salt to the water.",
              "Reduce heat to low and slowly pour in the cornmeal in a thin stream while whisking constantly.",
              "Continue whisking for the first 2 minutes to prevent lumps.",
              "Switch to a wooden spoon and stir every few minutes.",
              "Cook on low heat for 25 to 30 minutes, stirring regularly, until thick and creamy.",
              "The polenta should pull away from the sides of the pot.",
              "Remove from heat and stir in butter and grated parmesan.",
              "Add mascarpone if desired for extra creaminess.",
              "Season with pepper and serve immediately as a base for braised meats, vegetables, or mushroom ragu."
            ],
          },
          {
            name: "Southern Cornbread",
            servings: "8",
            prepTime: "10 min",
            cookTime: "25 min",
            ingredients: [
              "1.5 cups cornmeal",
              "1/2 cup flour",
              "1 tbsp sugar",
              "1 tbsp baking powder",
              "1 tsp salt",
              "1 cup buttermilk",
              "1 egg",
              "1/4 cup melted butter",
              "2 tbsp bacon drippings or oil"
            ],
            steps: [
              "Preheat oven to 220 degrees Celsius or 425 degrees Fahrenheit.",
              "Put bacon drippings in a 10-inch cast iron skillet and place in oven while it heats.",
              "Mix cornmeal, flour, sugar, baking powder, and salt in a bowl.",
              "In another bowl, whisk buttermilk, egg, and melted butter.",
              "Pour wet ingredients into dry and stir until just combined — don't overmix.",
              "Carefully remove the hot skillet from oven — the fat should be smoking.",
              "Pour the batter into the hot skillet. It should sizzle.",
              "Bake for 20 to 25 minutes until golden and a toothpick comes out clean.",
              "The hot skillet creates an incredible crispy crust on the bottom.",
              "Let cool 5 minutes, then cut into wedges and serve with butter."
            ],
          },
        ],
      },
    ,
      {
        name: "Couscous",
        tips: "Instant couscous just needs boiling water poured over it. Fluff with a fork, never a spoon. Add olive oil to prevent clumping.",
        cookingMethods: ["Steaming", "Boiling", "Salads", "As a side dish", "Stuffing vegetables"],
        storageInfo: "Dry: pantry 1 year. Cooked: fridge 3-5 days.",
        recipes: [
          {
            name: "Mediterranean Couscous Salad",
            servings: "4",
            prepTime: "15 min",
            cookTime: "5 min",
            ingredients: [
              "1.5 cups couscous",
              "1.5 cups boiling water",
              "1 cucumber diced",
              "1 cup cherry tomatoes halved",
              "1/2 red onion diced",
              "1/2 cup kalamata olives",
              "100g feta cheese cubed",
              "Fresh mint and parsley",
              "3 tbsp olive oil",
              "2 tbsp lemon juice",
              "Salt and pepper"
            ],
            steps: [
              "Place couscous in a bowl with a pinch of salt and a drizzle of olive oil.",
              "Pour boiling water over the couscous, cover tightly with plastic wrap or a plate.",
              "Let stand for 5 minutes.",
              "Uncover and fluff with a fork, breaking up any clumps.",
              "Let cool to room temperature.",
              "Add diced cucumber, halved cherry tomatoes, red onion, and olives.",
              "Cube the feta and add to the salad.",
              "Chop fresh mint and parsley and toss in.",
              "Whisk olive oil and lemon juice with salt and pepper for the dressing.",
              "Pour dressing over the salad and toss gently.",
              "Serve at room temperature or chilled."
            ],
          },
        ],
      },
    ],
  },
  {
    id: "protein",
    title: "Protein Foods",
    emoji: "🥩",
    description: "Meat, fish, eggs, and legumes — essential building blocks for every meal.",
    color: "bg-warm/10",
    items: [
      {
        name: "Chicken",
        tips: "Always cook to 165°F/74°C internal temp. Rest 5–10 min after cooking for juicier meat.",
        cookingMethods: ["Roasting", "Grilling", "Pan-searing", "Poaching", "Stewing"],
        storageInfo: "Fridge 1–2 days raw, 3–4 days cooked.",
        recipes: [
          {
            name: "Pan-Seared Chicken Breast",
            servings: "2",
            prepTime: "5 min",
            cookTime: "15 min",
            ingredients: ["2 chicken breasts", "Salt and pepper", "1 tsp garlic powder", "1 tsp paprika", "2 tbsp olive oil", "2 tbsp butter", "Fresh thyme"],
            steps: [
              "Pat the chicken breasts completely dry with paper towels.",
              "Season generously on both sides with salt, pepper, garlic powder, and paprika.",
              "Heat olive oil in a heavy skillet over medium-high heat until shimmering.",
              "Place chicken breasts in the pan presentation-side down.",
              "Cook without moving for 5 to 6 minutes until a golden crust forms.",
              "Flip the chicken and add butter and fresh thyme to the pan.",
              "Tilt the pan and baste the chicken with the melted herb butter.",
              "Cook for another 5 to 6 minutes until internal temperature reaches 74 degrees Celsius.",
              "Remove from pan and rest for 5 minutes before slicing."
            ],
          }
        ],
      },
      {
        name: "Beef",
        tips: "Let steak reach room temp before cooking. Sear on high heat for a good crust. Rest before slicing.",
        cookingMethods: ["Grilling", "Pan-searing", "Braising", "Stewing", "Roasting"],
        storageInfo: "Fridge 3–5 days raw, 3–4 days cooked.",
        recipes: [
          {
            name: "Perfect Pan-Seared Steak",
            servings: "2",
            prepTime: "30 min (resting)",
            cookTime: "10 min",
            ingredients: ["2 ribeye steaks, 2.5cm thick", "Salt and pepper", "2 tbsp vegetable oil", "3 tbsp butter", "3 garlic cloves, crushed", "Fresh rosemary and thyme"],
            steps: [
              "Take steaks out of the fridge 30 minutes before cooking to reach room temperature.",
              "Pat the steaks completely dry and season very generously with salt and pepper.",
              "Heat a cast iron pan over high heat until it begins to smoke.",
              "Add vegetable oil and carefully place the steaks in the pan.",
              "Sear for 3 to 4 minutes without moving until a deep brown crust forms.",
              "Flip the steaks and add butter, crushed garlic, rosemary, and thyme.",
              "Tilt the pan and baste the steaks with the aromatic butter for 2 to 3 minutes.",
              "Use a meat thermometer — 52 degrees Celsius for medium-rare.",
              "Transfer to a cutting board and rest for at least 5 minutes before slicing."
            ],
          }
        ],
      },
      {
        name: "Salmon",
        tips: "Skin-side down first for crispy skin. Cook to 145°F/63°C. Don't overcook — it dries out fast.",
        cookingMethods: ["Pan-searing", "Baking", "Grilling", "Poaching", "Smoking"],
        storageInfo: "Fridge 1–2 days raw. Cooked: 3 days.",
        recipes: [
          {
            name: "Crispy Skin Salmon",
            servings: "2",
            prepTime: "5 min",
            cookTime: "10 min",
            ingredients: ["2 salmon fillets, skin on", "Salt and pepper", "2 tbsp olive oil", "Lemon wedges", "Fresh dill"],
            steps: [
              "Pat the salmon fillets completely dry, especially the skin side.",
              "Score the skin lightly with a sharp knife in a crosshatch pattern.",
              "Season the flesh side with salt and pepper.",
              "Heat olive oil in a non-stick pan over medium-high heat.",
              "Place salmon skin-side down and press gently with a spatula for the first 30 seconds.",
              "Cook for 4 to 5 minutes until the skin is very crispy and golden.",
              "Flip carefully and cook flesh-side down for just 2 to 3 minutes.",
              "The center should still be slightly translucent for a moist result.",
              "Serve with lemon wedges and fresh dill."
            ],
          }
        ],
      },
      {
        name: "Eggs",
        tips: "Room temp eggs are best for baking. For hard-boiled: start in cold water, boil 10 min, ice bath.",
        cookingMethods: ["Scrambling", "Frying", "Boiling", "Poaching", "Baking"],
        storageInfo: "Fridge up to 5 weeks in shell.",
        recipes: [
          {
            name: "Perfect Scrambled Eggs",
            servings: "2",
            prepTime: "2 min",
            cookTime: "5 min",
            ingredients: ["4 eggs", "2 tbsp butter", "2 tbsp cream or milk", "Salt and pepper", "Chives for garnish"],
            steps: [
              "Crack the eggs into a bowl and add cream or milk.",
              "Whisk until completely combined — no streaks of white remaining.",
              "Melt butter in a non-stick pan over medium-low heat.",
              "Pour in the egg mixture.",
              "Wait 30 seconds, then gently push the eggs from the edges toward the center with a spatula.",
              "Continue pushing and folding every 15 seconds. Do not stir constantly.",
              "Remove the pan from heat when the eggs are still slightly wet — they will continue cooking.",
              "Season with salt and pepper and garnish with chopped chives."
            ],
          }
        ],
      },
      {
        name: "Lentils",
        tips: "No soaking needed (unlike most beans). Red lentils break down — great for soups. Green hold their shape.",
        cookingMethods: ["Boiling", "Soups & stews", "Salads", "Curries", "Making dahl"],
        storageInfo: "Dry: pantry for years. Cooked: fridge 5 days.",
        recipes: [
          {
            name: "Simple Lentil Soup",
            servings: "4",
            prepTime: "10 min",
            cookTime: "30 min",
            ingredients: ["200g red lentils", "1 onion, diced", "2 carrots, diced", "2 cloves garlic", "1 liter vegetable broth", "1 tsp cumin", "2 tbsp olive oil", "Lemon juice", "Salt and pepper"],
            steps: [
              "Rinse the red lentils under cold water until the water runs clear.",
              "Heat olive oil in a large pot over medium heat.",
              "Sauté diced onion and carrots for 5 minutes until softened.",
              "Add minced garlic and cumin, cook for 1 minute until fragrant.",
              "Add the lentils and vegetable broth. Stir well.",
              "Bring to a boil, then reduce heat and simmer for 20 to 25 minutes.",
              "The lentils will break down and thicken the soup naturally.",
              "Season with salt, pepper, and a squeeze of lemon juice.",
              "Blend partially for a creamier texture or leave chunky."
            ],
          }
        ],
      }
    ,
      {
        name: "Ground Beef",
        tips: "Don't overwork when forming patties. Use 80/20 fat ratio for juicy burgers. Brown in batches for proper searing.",
        cookingMethods: ["Pan-frying", "Grilling", "Braising", "Baking", "Stir-frying"],
        storageInfo: "Fridge 1-2 days. Freeze for 3-4 months.",
        recipes: [
          {
            name: "Classic Smash Burger",
            servings: "4",
            prepTime: "10 min",
            cookTime: "10 min",
            ingredients: [
              "500g ground beef 80/20",
              "4 burger buns",
              "4 slices American cheese",
              "Lettuce, tomato, onion",
              "Pickles",
              "Ketchup, mustard, mayo",
              "Salt and pepper",
              "1 tbsp oil"
            ],
            steps: [
              "Divide the ground beef into 8 equal balls — about 60g each.",
              "Heat a cast iron skillet or flat griddle to smoking hot.",
              "Season each ball generously with salt and pepper.",
              "Place a ball on the hot surface and immediately smash it flat with a sturdy spatula.",
              "Press hard — you want it as thin as possible. The edges should be lacy.",
              "Cook for 2 minutes without touching — a deep crust will form.",
              "Place a slice of cheese on one patty.",
              "Stack the second patty on top of the cheese.",
              "Cook for 1 more minute.",
              "Toast the buns on the hot surface for 30 seconds.",
              "Assemble with your preferred toppings — lettuce, tomato, onion, pickles, and sauces.",
              "Serve immediately while the cheese is melted."
            ],
          },
          {
            name: "Beef Bolognese Sauce",
            servings: "6",
            prepTime: "15 min",
            cookTime: "2 hours",
            ingredients: [
              "500g ground beef",
              "1 onion finely diced",
              "2 carrots finely diced",
              "2 celery stalks finely diced",
              "4 cloves garlic",
              "400g canned tomatoes",
              "2 tbsp tomato paste",
              "1 cup red wine",
              "1/2 cup milk",
              "Bay leaf",
              "Fresh basil",
              "Olive oil",
              "Salt and pepper",
              "Parmesan for serving"
            ],
            steps: [
              "Finely dice the onion, carrots, and celery — this is called soffritto.",
              "Heat olive oil in a heavy-bottomed pot over medium heat.",
              "Add the soffritto and cook for 10 minutes until soft and golden.",
              "Add garlic and cook for 1 minute.",
              "Increase heat and add ground beef, breaking it apart.",
              "Cook for 8 minutes until well browned.",
              "Add tomato paste and stir for 2 minutes.",
              "Pour in the red wine and let it reduce by half, about 5 minutes.",
              "Add canned tomatoes, bay leaf, and season with salt and pepper.",
              "Pour in the milk — this tenderizes the meat and reduces acidity.",
              "Bring to a gentle simmer.",
              "Cook on the lowest heat, partially covered, for at least 1.5 to 2 hours.",
              "Stir occasionally and add a splash of water if it gets too thick.",
              "Remove bay leaf, taste, and adjust seasoning.",
              "Serve over fresh pasta with grated parmesan and torn basil."
            ],
          },
        ],
      },
    ,
      {
        name: "Shrimp / Prawns",
        tips: "Don't overcook — they turn rubbery in seconds. Pink and C-shaped means done. O-shape means overcooked.",
        cookingMethods: ["Sautéing", "Grilling", "Boiling", "Deep-frying", "Steaming"],
        storageInfo: "Fresh: fridge 1-2 days. Frozen: up to 6 months.",
        recipes: [
          {
            name: "Garlic Butter Shrimp",
            servings: "4",
            prepTime: "10 min",
            cookTime: "8 min",
            ingredients: [
              "500g large shrimp peeled and deveined",
              "4 tbsp butter",
              "6 cloves garlic minced",
              "1/4 cup white wine",
              "Red pepper flakes",
              "Fresh parsley",
              "Lemon juice",
              "Salt and pepper"
            ],
            steps: [
              "Pat shrimp dry with paper towels — this ensures they sear instead of steam.",
              "Season with salt, pepper, and a pinch of red pepper flakes.",
              "Melt 2 tablespoons of butter in a large skillet over high heat.",
              "Add shrimp in a single layer and cook for 1.5 minutes without moving.",
              "Flip each shrimp and cook for 1 more minute. Remove from pan.",
              "Reduce heat to medium. Add remaining butter.",
              "Add minced garlic and cook for 30 seconds until fragrant.",
              "Pour in white wine and let it simmer for 1 minute.",
              "Return shrimp to the pan and toss in the garlic butter sauce.",
              "Squeeze fresh lemon juice over everything.",
              "Garnish with chopped parsley.",
              "Serve immediately with crusty bread to soak up the sauce."
            ],
          },
        ],
      },
    ,
      {
        name: "Pork Chops",
        tips: "Brine for juicier chops. Let rest 5 minutes after cooking. Internal temp 63°C/145°F with a short rest.",
        cookingMethods: ["Pan-searing", "Grilling", "Baking", "Braising", "Breading and frying"],
        storageInfo: "Fridge 3-5 days. Freeze for 4-6 months.",
        recipes: [
          {
            name: "Pan-Seared Pork Chops with Apple",
            servings: "4",
            prepTime: "10 min",
            cookTime: "20 min",
            ingredients: [
              "4 bone-in pork chops",
              "2 apples sliced",
              "3 tbsp butter",
              "2 cloves garlic",
              "Fresh sage leaves",
              "1/4 cup apple cider",
              "Salt and pepper",
              "1 tbsp oil"
            ],
            steps: [
              "Take pork chops out of the fridge 30 minutes before cooking.",
              "Pat dry and season generously with salt and pepper on both sides.",
              "Heat oil in a large skillet over medium-high heat until shimmering.",
              "Add pork chops and sear for 4 minutes without moving until a golden crust forms.",
              "Flip and cook for another 4 minutes.",
              "Add butter, garlic, and sage leaves to the pan.",
              "Tilt the pan and baste the chops with the foaming butter for 1 minute.",
              "Remove chops and let rest on a plate covered with foil.",
              "In the same pan, add sliced apples and cook for 3 minutes until golden.",
              "Pour in apple cider and scrape up any brown bits from the bottom.",
              "Simmer for 2 minutes until the sauce reduces slightly.",
              "Serve pork chops topped with the apple and sage butter sauce."
            ],
          },
        ],
      },
    ,
      {
        name: "Tofu",
        tips: "Press for at least 30 minutes to remove excess water. Firm or extra-firm for frying. Silken for smoothies and desserts.",
        cookingMethods: ["Pan-frying", "Baking", "Grilling", "Scrambling", "Making smoothies"],
        storageInfo: "Unopened: per package date. Opened: submerge in water, change daily, use within 5 days.",
        recipes: [
          {
            name: "Crispy Baked Tofu",
            servings: "4",
            prepTime: "40 min (pressing)",
            cookTime: "30 min",
            ingredients: [
              "2 blocks extra-firm tofu",
              "3 tbsp soy sauce",
              "1 tbsp sesame oil",
              "1 tbsp cornstarch",
              "1 tsp garlic powder",
              "1 tsp ginger powder",
              "1 tbsp maple syrup or honey"
            ],
            steps: [
              "Drain the tofu and wrap in clean kitchen towels or paper towels.",
              "Place a heavy object on top and press for 30 minutes to remove excess moisture.",
              "Cut the pressed tofu into 1-inch cubes.",
              "Mix soy sauce, sesame oil, garlic powder, ginger powder, and maple syrup.",
              "Toss the tofu cubes in this marinade and let sit for 15 minutes.",
              "Preheat oven to 200 degrees Celsius or 400 degrees Fahrenheit.",
              "Sprinkle cornstarch over the marinated tofu and toss to coat evenly.",
              "Spread tofu in a single layer on a parchment-lined baking sheet.",
              "Bake for 15 minutes, then flip each piece.",
              "Bake for another 15 minutes until crispy and golden on all sides.",
              "Serve with rice and stir-fried vegetables, or add to salads and bowls."
            ],
          },
        ],
      },
    ,
      {
        name: "Turkey",
        tips: "Brine for juicier meat. Don't stuff too tightly. Use a meat thermometer — 74°C/165°F in the thickest part of the thigh.",
        cookingMethods: ["Roasting", "Deep-frying", "Smoking", "Grilling", "Ground for burgers"],
        storageInfo: "Fresh: fridge 1-2 days. Frozen: up to 1 year.",
        recipes: [
          {
            name: "Herb-Roasted Turkey Breast",
            servings: "6",
            prepTime: "15 min",
            cookTime: "90 min",
            ingredients: [
              "1 bone-in turkey breast about 2.5 kg",
              "4 tbsp softened butter",
              "2 tbsp fresh rosemary chopped",
              "2 tbsp fresh thyme chopped",
              "4 cloves garlic minced",
              "1 lemon zested",
              "Salt and pepper",
              "1 cup chicken broth"
            ],
            steps: [
              "Take turkey breast out of the fridge 1 hour before cooking.",
              "Preheat oven to 165 degrees Celsius or 325 degrees Fahrenheit.",
              "Mix softened butter with rosemary, thyme, garlic, lemon zest, salt, and pepper.",
              "Carefully loosen the skin over the turkey breast with your fingers.",
              "Spread most of the herb butter under the skin directly on the meat.",
              "Rub the remaining herb butter on the outside of the skin.",
              "Season generously with salt and pepper.",
              "Place in a roasting pan and pour chicken broth in the bottom.",
              "Roast for about 1 hour and 15 minutes, basting every 30 minutes.",
              "Turkey is done when a thermometer reads 74 degrees Celsius or 165 degrees Fahrenheit.",
              "Let rest for 15 minutes before carving — the juices need to redistribute.",
              "Use the pan drippings to make gravy.",
              "Slice against the grain and serve."
            ],
          },
        ],
      },
    ,
      {
        name: "Lamb",
        tips: "Let come to room temperature before cooking. Pair with rosemary, garlic, and mint. Pink inside is perfect for most cuts.",
        cookingMethods: ["Roasting", "Grilling", "Braising", "Pan-searing", "Slow-cooking"],
        storageInfo: "Fridge 3-5 days. Freeze for 6-9 months.",
        recipes: [
          {
            name: "Herb-Crusted Rack of Lamb",
            servings: "4",
            prepTime: "15 min",
            cookTime: "25 min",
            ingredients: [
              "1 rack of lamb (8 ribs) frenched",
              "2 tbsp Dijon mustard",
              "1 cup breadcrumbs",
              "3 tbsp fresh herbs (rosemary, thyme, parsley)",
              "3 cloves garlic minced",
              "3 tbsp olive oil",
              "Salt and pepper"
            ],
            steps: [
              "Take rack of lamb out of fridge 30 minutes before cooking.",
              "Preheat oven to 220 degrees Celsius or 425 degrees Fahrenheit.",
              "Season the lamb generously with salt and pepper.",
              "Sear in a hot oiled skillet for 2 minutes on each side until browned all over.",
              "Mix breadcrumbs, chopped herbs, garlic, and olive oil in a bowl.",
              "Brush the top (fat side) of the lamb with Dijon mustard.",
              "Press the breadcrumb mixture firmly onto the mustard-coated surface.",
              "Place on a baking sheet with the bones curving down.",
              "Roast for 20 to 25 minutes for medium-rare (internal temp 57°C or 135°F).",
              "Add 5 more minutes for medium.",
              "Rest for 10 minutes loosely covered with foil.",
              "Cut between the ribs to separate into individual chops.",
              "Serve with mint sauce or chimichurri."
            ],
          },
        ],
      },
    ],
  },
  {
    id: "dairy",
    title: "Dairy & Alternatives",
    emoji: "🧀",
    description: "Milk, cheese, yogurt, and plant-based options for creamy, rich cooking.",
    color: "bg-muted",
    items: [
      {
        name: "Milk",
        tips: "Scald milk before adding to yeast doughs. Whole milk adds richness; skim for lighter dishes.",
        cookingMethods: ["Baking", "Making sauces (béchamel)", "Hot drinks", "Custards", "Soups"],
        storageInfo: "Fridge, use by date. Freeze up to 3 months.",
        recipes: [
          {
            name: "Classic Béchamel Sauce",
            servings: "4",
            prepTime: "2 min",
            cookTime: "10 min",
            ingredients: ["500ml whole milk", "40g butter", "40g flour", "Salt, pepper, nutmeg"],
            steps: [
              "Melt butter in a saucepan over medium heat.",
              "Add flour and whisk continuously for 1 to 2 minutes to cook the raw flour taste.",
              "Gradually pour in the milk, a little at a time, whisking constantly.",
              "Continue whisking and adding milk until all the milk is incorporated.",
              "Keep whisking over medium heat for 5 to 7 minutes until the sauce thickens.",
              "Season with salt, pepper, and a pinch of nutmeg.",
              "The sauce is ready when it coats the back of a spoon."
            ],
          }
        ],
      },
      {
        name: "Cheese",
        tips: "Serve at room temp for best flavor. Grate your own — pre-shredded has anti-caking agents.",
        cookingMethods: ["Melting", "Grating over dishes", "Baking", "Cheese boards", "Stuffing"],
        storageInfo: "Hard cheese: weeks. Soft: use within days.",
        recipes: [
          {
            name: "Classic Grilled Cheese Sandwich",
            servings: "1",
            prepTime: "2 min",
            cookTime: "6 min",
            ingredients: ["2 slices bread", "60g cheddar or gruyère, sliced", "1 tbsp butter, softened", "Optional: mustard"],
            steps: [
              "Butter one side of each bread slice evenly.",
              "Place one slice butter-side down in a cold non-stick pan.",
              "Layer the cheese slices on top. Add mustard if desired.",
              "Place the second bread slice on top, butter-side facing up.",
              "Turn heat to medium-low.",
              "Cook for 3 to 4 minutes until the bottom is golden brown.",
              "Flip carefully and cook for another 2 to 3 minutes until cheese is melted.",
              "Cut diagonally and serve immediately while the cheese is still gooey."
            ],
          }
        ],
      },
      {
        name: "Yogurt",
        tips: "Greek yogurt substitutes for sour cream. Don't boil — it curdles. Strain for thicker texture.",
        cookingMethods: ["Marinades", "Smoothies", "Baking", "Dressings", "Parfaits"],
        storageInfo: "Fridge 1–2 weeks past date if sealed.",
        recipes: [
          {
            name: "Yogurt Parfait",
            servings: "1",
            prepTime: "5 min",
            cookTime: "0 min",
            ingredients: ["200g Greek yogurt", "50g granola", "Fresh berries", "1 tbsp honey", "1 tsp chia seeds"],
            steps: [
              "Spoon a layer of Greek yogurt into the bottom of a glass or jar.",
              "Add a layer of granola on top of the yogurt.",
              "Add a layer of mixed fresh berries.",
              "Repeat the layers: yogurt, granola, berries.",
              "Drizzle honey over the top layer.",
              "Sprinkle chia seeds on top.",
              "Serve immediately so the granola stays crunchy."
            ],
          }
        ],
      },
      {
        name: "Butter",
        tips: "Cold butter for flaky pastry. Brown butter adds nutty depth. Clarified butter has a higher smoke point.",
        cookingMethods: ["Sautéing", "Baking", "Making sauces", "Spreading", "Browning"],
        storageInfo: "Fridge 1 month. Freeze up to 6 months.",
        recipes: [
          {
            name: "Brown Butter",
            servings: "Makes about 60ml",
            prepTime: "0 min",
            cookTime: "5 min",
            ingredients: ["100g unsalted butter"],
            steps: [
              "Cut butter into even-sized pieces for even melting.",
              "Place in a light-colored saucepan so you can see the color change.",
              "Melt over medium heat, stirring occasionally.",
              "The butter will foam and bubble as the water evaporates.",
              "Watch carefully — the milk solids at the bottom will begin to turn golden.",
              "Swirl the pan and once the butter smells nutty and turns amber, remove from heat immediately.",
              "Pour into a heatproof bowl to stop the cooking.",
              "Use immediately or store in the fridge for up to 2 weeks."
            ],
          }
        ],
      },
      {
        name: "Almond Milk",
        tips: "Shake before using. Unsweetened works best for savory cooking. May curdle in hot coffee — warm gently.",
        cookingMethods: ["Smoothies", "Baking", "Cereal", "Coffee", "Soups"],
        storageInfo: "Opened: fridge 7–10 days.",
        recipes: [
          {
            name: "Homemade Almond Milk",
            servings: "4 cups",
            prepTime: "8 hours (soaking)",
            cookTime: "5 min",
            ingredients: ["1 cup raw almonds", "4 cups water", "Pinch of salt", "Optional: 1 date or 1 tsp vanilla for sweetness"],
            steps: [
              "Soak raw almonds in water overnight or for at least 8 hours.",
              "Drain and rinse the soaked almonds.",
              "Add almonds and 4 cups of fresh water to a blender.",
              "Blend on high for 1 to 2 minutes until very smooth and milky.",
              "Strain through a nut milk bag or fine cheesecloth into a bowl, squeezing out all liquid.",
              "Add a pinch of salt and optional sweetener. Blend briefly.",
              "Pour into a sealed bottle and refrigerate.",
              "Shake before each use — natural separation is normal. Use within 4 to 5 days."
            ],
          }
        ],
      }
    ,
      {
        name: "Heavy Cream",
        tips: "Chill bowl and beaters before whipping. Don't over-whip or you'll get butter. Add sugar at soft peak stage.",
        cookingMethods: ["Whipping", "Making ganache", "Sauces", "Soups", "Ice cream base"],
        storageInfo: "Fridge per date. Whipped: use within hours.",
        recipes: [
          {
            name: "Homemade Whipped Cream",
            servings: "8",
            prepTime: "10 min",
            cookTime: "0 min",
            ingredients: [
              "2 cups heavy cream very cold",
              "3 tbsp powdered sugar",
              "1 tsp vanilla extract"
            ],
            steps: [
              "Place a metal mixing bowl and whisk attachment in the freezer for 15 minutes.",
              "Pour the very cold heavy cream into the chilled bowl.",
              "Begin whipping on medium speed.",
              "When the cream starts to thicken and show tracks, add powdered sugar and vanilla.",
              "Increase speed to medium-high.",
              "Whip until soft peaks form — the cream should hold its shape but curl when you lift the whisk.",
              "For stiff peaks, whip a bit more — but stop before it looks grainy.",
              "Use immediately or refrigerate for up to 4 hours.",
              "If it separates, gently re-whisk before serving."
            ],
          },
          {
            name: "Chocolate Ganache",
            servings: "2 cups",
            prepTime: "5 min",
            cookTime: "5 min",
            ingredients: [
              "200g dark chocolate finely chopped",
              "200ml heavy cream",
              "1 tbsp butter",
              "Pinch of salt"
            ],
            steps: [
              "Finely chop the dark chocolate and place in a heatproof bowl.",
              "Heat the heavy cream in a saucepan until it just begins to simmer — do not boil.",
              "Pour the hot cream over the chopped chocolate.",
              "Let it sit for 1 minute without stirring.",
              "Stir slowly from the center outward in small circles until smooth and glossy.",
              "Add butter and a pinch of salt, stir until combined.",
              "For a pourable glaze, use while warm.",
              "For a spreadable frosting, let cool at room temperature for 2 hours.",
              "For truffles, refrigerate until firm enough to roll into balls."
            ],
          },
        ],
      },
    ,
      {
        name: "Eggs",
        tips: "Room temperature eggs whip better. Fresh eggs have firm whites. Older eggs peel easier when boiled.",
        cookingMethods: ["Boiling", "Frying", "Scrambling", "Poaching", "Baking", "Making meringue"],
        storageInfo: "Refrigerate for 3-5 weeks. Don't wash until ready to use.",
        recipes: [
          {
            name: "Perfect Scrambled Eggs",
            servings: "2",
            prepTime: "2 min",
            cookTime: "5 min",
            ingredients: [
              "4 large eggs",
              "1 tbsp butter",
              "2 tbsp cream or milk",
              "Salt and pepper",
              "Fresh chives"
            ],
            steps: [
              "Crack eggs into a bowl and add cream or milk.",
              "Whisk vigorously until the mixture is uniform — no white streaks.",
              "Season with a pinch of salt.",
              "Heat a non-stick pan over medium-low heat.",
              "Add butter and let it melt and foam.",
              "Pour in the egg mixture.",
              "Let it sit for 20 seconds until the edges just start to set.",
              "Using a spatula, gently push the eggs from the edges toward the center.",
              "Let sit again for 20 seconds, then push again.",
              "Continue this process — the key is patience and low heat.",
              "Remove from heat while the eggs still look slightly wet — they continue cooking from residual heat.",
              "Season with pepper and fresh chives.",
              "Serve immediately on warm toast."
            ],
          },
          {
            name: "Perfectly Boiled Eggs",
            servings: "6",
            prepTime: "1 min",
            cookTime: "12 min",
            ingredients: [
              "6 large eggs",
              "Water",
              "Ice for ice bath"
            ],
            steps: [
              "Place eggs in a single layer in a saucepan.",
              "Cover with cold water by 1 inch.",
              "Bring to a rolling boil over high heat.",
              "Once boiling, cover and remove from heat.",
              "For soft-boiled (runny yolk): let sit 6 minutes.",
              "For medium-boiled (jammy yolk): let sit 9 minutes.",
              "For hard-boiled (fully set): let sit 12 minutes.",
              "Immediately transfer eggs to an ice bath for 5 minutes.",
              "Tap the shell gently all around, then peel starting from the wider end where the air pocket is.",
              "Peeling under running water helps remove stubborn shell bits."
            ],
          },
          {
            name: "Classic French Omelette",
            servings: "1",
            prepTime: "3 min",
            cookTime: "3 min",
            ingredients: [
              "3 large eggs",
              "1 tbsp butter",
              "Salt and pepper",
              "Fillings: cheese, herbs, mushrooms, ham"
            ],
            steps: [
              "Crack 3 eggs into a bowl and beat with a fork until completely combined.",
              "Season with salt and pepper.",
              "Heat an 8-inch non-stick pan over medium-high heat.",
              "Add butter and swirl to coat the entire surface.",
              "When the butter foams and the foam begins to subside, pour in the eggs.",
              "Stir quickly with a fork or chopstick for 15 seconds, making small curds.",
              "Let the eggs set for 10 seconds to form a thin skin on the bottom.",
              "Add your fillings to one half of the omelette.",
              "Tilt the pan and fold the omelette in half onto itself.",
              "Slide onto a warm plate.",
              "The outside should be pale and smooth, the inside slightly creamy.",
              "Serve immediately."
            ],
          },
        ],
      },
    ,
      {
        name: "Paneer (Indian Cottage Cheese)",
        tips: "Homemade paneer is easy and far superior. Don't boil milk — bring to a gentle simmer. Press well for firm paneer.",
        cookingMethods: ["Pan-frying", "Grilling", "Crumbling", "Curries", "Making at home"],
        storageInfo: "Fridge in water for 3-4 days. Change water daily.",
        recipes: [
          {
            name: "Homemade Paneer",
            servings: "250g block",
            prepTime: "10 min",
            cookTime: "15 min",
            ingredients: [
              "1 liter whole milk",
              "2 tbsp lemon juice or white vinegar",
              "Pinch of salt",
              "Cheesecloth or thin cotton cloth"
            ],
            steps: [
              "Pour the milk into a heavy-bottomed pot.",
              "Heat over medium heat, stirring occasionally to prevent scorching.",
              "When the milk comes to a gentle boil, reduce heat to low.",
              "Add lemon juice or vinegar, one tablespoon at a time, stirring gently.",
              "The milk will curdle — the white solids (curds) will separate from the yellow-green liquid (whey).",
              "If it doesn't curdle completely, add a bit more acid.",
              "Turn off the heat and let sit for 5 minutes.",
              "Line a colander with cheesecloth and place over a bowl.",
              "Pour the curdled milk through the cheesecloth to strain.",
              "Rinse the curds under cool water to remove the acidic taste.",
              "Gather the cloth and squeeze out excess water.",
              "Shape into a block and place on a plate.",
              "Put a heavy weight on top and press for 1 to 2 hours.",
              "The longer you press, the firmer the paneer.",
              "Cut into cubes and use in any recipe, or store in water in the fridge."
            ],
          },
          {
            name: "Paneer Tikka",
            servings: "4",
            prepTime: "30 min + marinating",
            cookTime: "15 min",
            ingredients: [
              "300g paneer cubed",
              "1 bell pepper cubed",
              "1 onion cubed",
              "1/2 cup yogurt",
              "2 tbsp tikka masala paste or powder",
              "1 tbsp lemon juice",
              "1 tsp ginger-garlic paste",
              "Salt",
              "Oil for brushing",
              "Chaat masala for finishing"
            ],
            steps: [
              "Cut paneer, bell pepper, and onion into similar-sized cubes.",
              "Mix yogurt, tikka masala, lemon juice, ginger-garlic paste, and salt.",
              "Add the paneer and vegetables to the marinade. Toss to coat.",
              "Refrigerate for at least 30 minutes, ideally 2 hours.",
              "Thread the marinated paneer and vegetables onto skewers, alternating.",
              "Preheat grill or oven broiler to high.",
              "Brush the skewers with oil.",
              "Grill or broil for 4 to 5 minutes per side until charred spots appear.",
              "The paneer should be golden with slightly crispy edges.",
              "Sprinkle with chaat masala and squeeze lemon juice over the top.",
              "Serve with mint chutney and sliced onions."
            ],
          },
        ],
      },
    ,
      {
        name: "Mozzarella",
        tips: "Fresh mozzarella is best at room temperature. Low-moisture mozzarella melts better for pizza. Don't add too early in cooking.",
        cookingMethods: ["Raw in salads", "Melting on pizza", "Stuffing", "Frying (sticks)", "Baking"],
        storageInfo: "Fresh: in liquid, fridge 5 days. Shredded: fridge 1 week.",
        recipes: [
          {
            name: "Caprese Salad",
            servings: "4",
            prepTime: "10 min",
            cookTime: "0 min",
            ingredients: [
              "2 large fresh mozzarella balls",
              "4 ripe tomatoes",
              "Fresh basil leaves",
              "Extra virgin olive oil",
              "Balsamic glaze",
              "Flaky sea salt",
              "Fresh cracked pepper"
            ],
            steps: [
              "Slice mozzarella and tomatoes into quarter-inch thick rounds.",
              "Arrange alternating slices of tomato and mozzarella on a large platter.",
              "Overlap them slightly in a circular or linear pattern.",
              "Tuck fresh basil leaves between the slices.",
              "Drizzle generously with extra virgin olive oil.",
              "Drizzle balsamic glaze in a zigzag pattern.",
              "Sprinkle with flaky sea salt and cracked pepper.",
              "Let sit at room temperature for 10 minutes before serving for the best flavor."
            ],
          },
        ],
      },
    ],
  },
  {
    id: "nuts-seeds",
    title: "Nuts, Seeds & Fats",
    emoji: "🥜",
    description: "Almonds, seeds, olive oil, and more — for crunch, flavor, and healthy fats.",
    color: "bg-accent/20",
    items: [
      {
        name: "Almonds",
        tips: "Toast at 350°F for 8–10 min for deeper flavor. Blanch to remove skins easily.",
        cookingMethods: ["Snacking raw", "Toasting", "Making almond butter", "Baking", "Salads"],
        storageInfo: "Airtight container, cool place, 6 months.",
        recipes: [
          {
            name: "Homemade Almond Butter",
            servings: "1 jar",
            prepTime: "5 min",
            cookTime: "15 min",
            ingredients: ["300g raw almonds", "1 tbsp coconut oil (optional)", "Pinch of salt", "1 tsp honey (optional)"],
            steps: [
              "Preheat oven to 175 degrees Celsius or 350 degrees Fahrenheit.",
              "Spread almonds on a baking sheet in a single layer.",
              "Roast for 10 to 12 minutes, stirring once, until golden and fragrant.",
              "Let the almonds cool for 5 minutes.",
              "Transfer to a food processor and blend on high.",
              "The almonds will go through stages: chopped, then flour, then clumpy, then smooth.",
              "This takes 10 to 15 minutes of blending. Scrape down the sides every 2 minutes.",
              "Once smooth and pourable, add salt and optional coconut oil or honey.",
              "Blend for another 30 seconds and transfer to a jar."
            ],
          }
        ],
      },
      {
        name: "Sunflower Seeds",
        tips: "Toast in a dry pan until fragrant. Great as a nut-free alternative in recipes.",
        cookingMethods: ["Toasting", "Salad topping", "Baking into bread", "Making seed butter"],
        storageInfo: "Airtight container, fridge for longer life.",
        recipes: [
          {
            name: "Toasted Sunflower Seeds",
            servings: "2 cups",
            prepTime: "1 min",
            cookTime: "8 min",
            ingredients: ["200g raw sunflower seeds", "1 tsp olive oil", "Salt to taste", "Optional: garlic powder, paprika"],
            steps: [
              "Heat a dry skillet over medium heat.",
              "Add sunflower seeds in a single layer.",
              "Toast for 5 to 8 minutes, stirring frequently to prevent burning.",
              "The seeds are done when they turn golden and start to pop.",
              "Remove from heat and toss with a drizzle of olive oil.",
              "Season with salt and optional spices while still warm.",
              "Let cool completely — they will crisp up further.",
              "Store in an airtight container for up to 2 weeks."
            ],
          }
        ],
      },
      {
        name: "Olive Oil",
        tips: "Extra virgin for dressings and finishing. Regular/light for high-heat cooking. Never overheat EVOO.",
        cookingMethods: ["Dressings", "Sautéing", "Drizzling", "Marinades", "Baking"],
        storageInfo: "Cool, dark place. Use within 6 months of opening.",
        recipes: [
          {
            name: "Classic Vinaigrette",
            servings: "4",
            prepTime: "5 min",
            cookTime: "0 min",
            ingredients: ["80ml extra virgin olive oil", "3 tbsp red wine vinegar", "1 tsp Dijon mustard", "1 small garlic clove, minced", "Salt and pepper", "1 tsp honey (optional)"],
            steps: [
              "Add Dijon mustard, minced garlic, and vinegar to a jar with a tight lid.",
              "Add salt, pepper, and optional honey.",
              "Pour in the olive oil.",
              "Close the lid tightly and shake vigorously for 15 to 20 seconds.",
              "The dressing should look creamy and emulsified.",
              "Taste and adjust seasoning — more vinegar for tanginess, more oil for mellowness.",
              "Use immediately or refrigerate for up to 1 week. Shake before each use."
            ],
          }
        ],
      },
      {
        name: "Cashews",
        tips: "Soak for 2–4 hours to blend into creamy sauces and dairy-free cheese.",
        cookingMethods: ["Snacking", "Making cashew cream", "Stir-frying", "Baking", "Curries"],
        storageInfo: "Airtight in fridge or freezer.",
        recipes: [
          {
            name: "Cashew Cream Sauce",
            servings: "4",
            prepTime: "2 hours (soaking)",
            cookTime: "5 min",
            ingredients: ["150g raw cashews", "200ml water", "2 tbsp nutritional yeast", "1 tbsp lemon juice", "1 garlic clove", "Salt to taste"],
            steps: [
              "Soak raw cashews in boiling water for at least 2 hours, or cold water overnight.",
              "Drain and rinse the soaked cashews.",
              "Add cashews, fresh water, nutritional yeast, lemon juice, and garlic to a blender.",
              "Blend on high for 2 to 3 minutes until completely smooth and creamy.",
              "Taste and adjust salt and lemon juice.",
              "For a thinner sauce, add more water one tablespoon at a time.",
              "Use immediately as a pasta sauce, drizzle, or dip.",
              "Store in the fridge for up to 5 days."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "spices",
    title: "Spices & Herbs",
    emoji: "🌿",
    description: "The soul of cooking — chilies, cinnamon, turmeric, basil, and more.",
    color: "bg-primary/5",
    items: [
      {
        name: "Chili Powder",
        tips: "Toast in oil briefly to bloom the flavor. Add early in cooking for depth, late for heat.",
        cookingMethods: ["Seasoning meats", "Soups & stews", "Marinades", "Chili con carne", "Rubs"],
        storageInfo: "Airtight jar, 6 months for best potency.",
        recipes: [
          {
            name: "Chili Spice Rub",
            servings: "Enough for 1kg of meat",
            prepTime: "5 min",
            cookTime: "0 min",
            ingredients: ["2 tbsp chili powder", "1 tbsp cumin", "1 tsp garlic powder", "1 tsp onion powder", "1 tsp smoked paprika", "1 tsp brown sugar", "Salt and pepper"],
            steps: [
              "Combine all the spices in a small bowl.",
              "Mix thoroughly until evenly blended.",
              "Taste a tiny amount — adjust heat with more or less chili powder.",
              "Pat your meat completely dry with paper towels.",
              "Rub the spice mixture generously all over the meat.",
              "Let the rubbed meat rest for at least 15 minutes at room temperature.",
              "Cook as desired — grill, roast, or pan-sear.",
              "Store unused spice rub in an airtight container for up to 3 months."
            ],
          }
        ],
      },
      {
        name: "Cinnamon",
        tips: "Use sticks in slow-cooking liquids, ground in baking. Pairs with both sweet and savory.",
        cookingMethods: ["Baking", "Hot drinks", "Curries", "Oatmeal", "Fruit dishes"],
        storageInfo: "Ground: 6 months. Sticks: 1 year.",
        recipes: [
          {
            name: "Cinnamon Sugar Toast",
            servings: "2",
            prepTime: "2 min",
            cookTime: "3 min",
            ingredients: ["4 slices bread", "2 tbsp soft butter", "2 tbsp sugar", "1 tsp ground cinnamon"],
            steps: [
              "Mix sugar and cinnamon together in a small bowl.",
              "Toast the bread slices until golden.",
              "Immediately spread soft butter on each slice while still hot.",
              "Sprinkle the cinnamon sugar mixture generously over the buttered toast.",
              "The butter will melt and the sugar will slightly caramelize.",
              "Cut into triangles and serve warm."
            ],
          }
        ],
      },
      {
        name: "Turmeric",
        tips: "Use with black pepper to boost absorption. Stains everything — handle carefully. Earthy, warm flavor.",
        cookingMethods: ["Curries", "Golden milk", "Rice dishes", "Smoothies", "Soups"],
        storageInfo: "Ground: 2–3 years. Fresh root: fridge 2 weeks.",
        recipes: [
          {
            name: "Golden Milk (Turmeric Latte)",
            servings: "1",
            prepTime: "2 min",
            cookTime: "5 min",
            ingredients: ["250ml milk (any kind)", "1 tsp ground turmeric", "Half tsp cinnamon", "Pinch of black pepper", "1 tsp honey", "Small piece of fresh ginger (optional)"],
            steps: [
              "Pour the milk into a small saucepan.",
              "Add turmeric, cinnamon, and black pepper.",
              "If using fresh ginger, grate it directly into the milk.",
              "Warm over medium heat, whisking continuously.",
              "Heat until steaming but not boiling — about 3 to 4 minutes.",
              "Strain into a mug if you used fresh ginger.",
              "Stir in honey to taste.",
              "Sprinkle a pinch of cinnamon on top and drink warm."
            ],
          }
        ],
      },
      {
        name: "Basil",
        tips: "Add fresh basil at the end — heat destroys flavor. Tear leaves instead of cutting for better aroma.",
        cookingMethods: ["Pesto", "Salads", "Pizza topping", "Thai curries", "Pasta sauces"],
        storageInfo: "Room temp in water like flowers. Use within days.",
        recipes: [
          {
            name: "Classic Basil Pesto",
            servings: "4",
            prepTime: "10 min",
            cookTime: "0 min",
            ingredients: ["50g fresh basil leaves", "30g pine nuts, toasted", "2 garlic cloves", "50g grated parmesan", "80ml extra virgin olive oil", "Salt to taste"],
            steps: [
              "Toast pine nuts in a dry pan for 2 to 3 minutes until golden. Watch carefully as they burn quickly.",
              "Add basil leaves, toasted pine nuts, and garlic cloves to a food processor.",
              "Pulse several times until coarsely chopped.",
              "Add the grated parmesan and pulse again.",
              "With the processor running, slowly drizzle in the olive oil.",
              "Blend until you reach your desired consistency — some prefer it chunky.",
              "Season with salt to taste.",
              "Use immediately on pasta, bread, or as a sauce. Store in fridge with a layer of olive oil on top."
            ],
          }
        ],
      },
      {
        name: "Cilantro",
        tips: "Use stems too — they have great flavor. Rinse well to remove grit. Some people taste soap — genetic!",
        cookingMethods: ["Garnishing", "Salsas", "Curries", "Salads", "Chutneys"],
        storageInfo: "Fridge in jar of water, covered. Up to 2 weeks.",
        recipes: [
          {
            name: "Fresh Cilantro Chutney",
            servings: "1 cup",
            prepTime: "10 min",
            cookTime: "0 min",
            ingredients: ["1 large bunch cilantro with stems", "1 green chili", "2 tbsp lemon juice", "1 small onion", "1 tsp cumin", "Salt to taste", "Water as needed"],
            steps: [
              "Wash the cilantro thoroughly, including stems.",
              "Roughly chop the cilantro, onion, and green chili.",
              "Add all ingredients to a blender.",
              "Add lemon juice, cumin, and salt.",
              "Blend until smooth, adding small amounts of water for a pourable consistency.",
              "Taste and adjust salt, lemon, and chili to your preference.",
              "Transfer to a jar and refrigerate. Use within 5 days."
            ],
          }
        ],
      }
    ,
      {
        name: "Ginger",
        tips: "Peel with a spoon — it follows the contours better than a knife. Freeze and grate frozen for easiest use.",
        cookingMethods: ["Grating fresh", "Mincing", "Slicing for tea", "Pickling", "Making paste"],
        storageInfo: "Fridge in paper bag 3 weeks. Freeze for months.",
        recipes: [
          {
            name: "Ginger Tea (Adrak Chai)",
            servings: "2",
            prepTime: "5 min",
            cookTime: "10 min",
            ingredients: [
              "2 cups water",
              "1 inch fresh ginger sliced",
              "2 tbsp honey",
              "Lemon juice",
              "Fresh mint (optional)"
            ],
            steps: [
              "Slice the ginger into thin rounds — no need to peel if organic.",
              "For stronger flavor, crush the slices lightly with the back of a knife.",
              "Add water and ginger to a small pot.",
              "Bring to a boil, then reduce heat and simmer for 8 to 10 minutes.",
              "The longer you simmer, the stronger the ginger flavor.",
              "Strain into cups.",
              "Stir in honey while the tea is hot.",
              "Add a squeeze of fresh lemon juice.",
              "Add fresh mint leaves if desired.",
              "Drink hot — excellent for sore throats and digestion."
            ],
          },
        ],
      },
    ,
      {
        name: "Garlic",
        tips: "Crush, then let sit 10 minutes before cooking for maximum health benefits. Don't burn — it goes bitter in seconds.",
        cookingMethods: ["Roasting whole", "Mincing and sautéing", "Making paste", "Confit in oil", "Raw in dressings"],
        storageInfo: "Whole bulb: room temp 3-6 months. Peeled: fridge 1 week.",
        recipes: [
          {
            name: "Roasted Garlic",
            servings: "1 bulb",
            prepTime: "5 min",
            cookTime: "40 min",
            ingredients: [
              "1 whole garlic bulb",
              "1 tbsp olive oil",
              "Pinch of salt",
              "Aluminum foil"
            ],
            steps: [
              "Preheat oven to 200 degrees Celsius or 400 degrees Fahrenheit.",
              "Cut the top quarter off the garlic bulb to expose all the cloves.",
              "Place the bulb on a piece of aluminum foil.",
              "Drizzle olive oil over the exposed cloves so it seeps between them.",
              "Sprinkle with a pinch of salt.",
              "Wrap the foil around the garlic, sealing it loosely at the top.",
              "Bake for 35 to 40 minutes until the cloves are golden and butter-soft.",
              "Let cool enough to handle.",
              "Squeeze the bulb from the bottom — the soft, sweet garlic will pop right out.",
              "Spread on bread, mix into mashed potatoes, or use as a base for sauces."
            ],
          },
          {
            name: "Garlic Bread",
            servings: "6",
            prepTime: "10 min",
            cookTime: "12 min",
            ingredients: [
              "1 baguette or Italian bread",
              "6 tbsp softened butter",
              "4 cloves garlic minced",
              "2 tbsp fresh parsley chopped",
              "1/4 cup parmesan grated",
              "Pinch of salt"
            ],
            steps: [
              "Preheat oven to 200 degrees Celsius or 400 degrees Fahrenheit.",
              "Mix softened butter with minced garlic, parsley, parmesan, and salt.",
              "Slice the baguette in half lengthwise.",
              "Spread the garlic butter generously on both cut sides.",
              "Place both halves cut-side up on a baking sheet.",
              "Bake for 10 to 12 minutes until the edges are golden and the butter is bubbling.",
              "For extra crispiness, broil for the last 1 to 2 minutes — watch carefully.",
              "Cut into pieces and serve immediately.",
              "Perfect alongside pasta, soup, or salad."
            ],
          },
        ],
      },
    ,
      {
        name: "Black Pepper",
        tips: "Always grind fresh — pre-ground loses flavor fast. Toast whole peppercorns to intensify flavor. Different colors have different intensities.",
        cookingMethods: ["Grinding fresh", "Toasting whole", "Making pepper sauce", "Crusting meats", "In marinades"],
        storageInfo: "Whole peppercorns: 3-4 years. Ground: 6 months max.",
        recipes: [
          {
            name: "Steak au Poivre (Pepper-Crusted Steak)",
            servings: "2",
            prepTime: "10 min",
            cookTime: "15 min",
            ingredients: [
              "2 thick-cut steaks (ribeye or filet mignon)",
              "3 tbsp black peppercorns coarsely crushed",
              "2 tbsp butter",
              "1 tbsp oil",
              "1/4 cup brandy or cognac",
              "1/2 cup heavy cream",
              "Salt"
            ],
            steps: [
              "Take steaks out of the fridge 30 minutes before cooking.",
              "Coarsely crush peppercorns using the bottom of a heavy pan or mortar and pestle.",
              "Season steaks with salt on both sides.",
              "Press the crushed peppercorns firmly onto both sides of each steak.",
              "Heat oil and 1 tablespoon butter in a heavy skillet until smoking.",
              "Sear steaks for 3 to 4 minutes per side for medium-rare.",
              "Remove steaks and let rest on a plate.",
              "In the same pan, carefully add brandy — it may flame, which is fine and adds flavor.",
              "Let the brandy reduce by half, scraping up the browned bits.",
              "Add heavy cream and remaining butter.",
              "Simmer for 2 minutes until the sauce thickens.",
              "Pour the pepper cream sauce over the rested steaks.",
              "Serve with roasted potatoes or a simple salad."
            ],
          },
        ],
      },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    emoji: "☕",
    description: "Tea, coffee, juices, and more — essential drinks and their preparation.",
    color: "bg-secondary/10",
    items: [
      {
        name: "Coffee",
        tips: "Grind just before brewing. Use 2 tbsp per 6 oz water. Water temp: 195–205°F.",
        cookingMethods: ["Pour-over", "French press", "Espresso", "Cold brew", "Turkish"],
        storageInfo: "Beans in airtight container, use within 2 weeks.",
        recipes: [
          {
            name: "Cold Brew Coffee",
            servings: "4",
            prepTime: "5 min",
            cookTime: "12 hours (steeping)",
            ingredients: ["100g coarsely ground coffee", "700ml cold filtered water", "Ice", "Milk or cream (optional)"],
            steps: [
              "Coarsely grind the coffee beans — they should look like raw sugar.",
              "Add the ground coffee to a large jar or pitcher.",
              "Pour in the cold filtered water and stir gently.",
              "Cover and refrigerate for 12 to 18 hours.",
              "Strain through a fine mesh sieve lined with a coffee filter or cheesecloth.",
              "This concentrate is strong — dilute with equal parts water or milk.",
              "Pour over ice and add milk or cream if desired.",
              "Store the concentrate in the fridge for up to 2 weeks."
            ],
          }
        ],
      },
      {
        name: "Tea",
        tips: "Green tea: 175°F, 2–3 min. Black tea: 212°F, 3–5 min. Don't over-steep — gets bitter.",
        cookingMethods: ["Steeping", "Iced tea", "Chai (simmered with spices)", "Matcha whisking"],
        storageInfo: "Cool, dark, airtight. Loose leaf: 6–12 months.",
        recipes: [
          {
            name: "Masala Chai",
            servings: "2",
            prepTime: "5 min",
            cookTime: "10 min",
            ingredients: ["2 cups water", "1 cup milk", "2 tbsp loose black tea", "4 crushed cardamom pods", "1 cinnamon stick", "4 cloves", "1 inch fresh ginger, sliced", "2 tbsp sugar"],
            steps: [
              "Crush the cardamom pods and slice the ginger.",
              "Add water to a saucepan with ginger, cardamom, cinnamon stick, and cloves.",
              "Bring to a boil and simmer for 3 minutes to release the spice flavors.",
              "Add the loose tea leaves and simmer for 2 more minutes.",
              "Pour in the milk and bring back to a gentle boil.",
              "Let it rise and reduce heat just before it overflows. Repeat this 2 to 3 times for strong flavor.",
              "Add sugar and stir well.",
              "Strain into cups and serve hot."
            ],
          }
        ],
      },
      {
        name: "Fresh Juice",
        tips: "Drink immediately for best nutrition. Citrus fruits yield more juice at room temperature.",
        cookingMethods: ["Juicing", "Blending", "Pressing", "Mixing cocktails"],
        storageInfo: "Fresh: drink same day. Sealed: fridge 2–3 days.",
        recipes: [
          {
            name: "Green Detox Juice",
            servings: "1",
            prepTime: "10 min",
            cookTime: "0 min",
            ingredients: ["2 green apples", "1 cucumber", "4 stalks celery", "1 inch ginger", "1 lemon, peeled", "Handful of spinach"],
            steps: [
              "Wash all produce thoroughly.",
              "Cut the apples and cucumber into pieces that fit your juicer.",
              "Peel the lemon and ginger.",
              "Feed all ingredients through the juicer, alternating leafy and firm pieces.",
              "Stir the juice well to combine all flavors.",
              "Pour over ice if desired.",
              "Drink immediately for maximum nutritional benefit."
            ]
          }
        ]
      }
    ,
      {
        name: "Hot Chocolate",
        tips: "Use real chocolate, not just cocoa powder. Warm the milk slowly — never boil. A pinch of salt enhances sweetness.",
        cookingMethods: ["Stovetop melting", "Microwave", "Making bombs", "Iced"],
        storageInfo: "Best fresh. Mix can be stored dry for months.",
        recipes: [
          {
            name: "Rich Hot Chocolate",
            servings: "2",
            prepTime: "5 min",
            cookTime: "10 min",
            ingredients: [
              "2 cups whole milk",
              "100g dark chocolate chopped",
              "2 tbsp cocoa powder",
              "2 tbsp sugar",
              "Pinch of salt",
              "1/2 tsp vanilla",
              "Whipped cream and marshmallows"
            ],
            steps: [
              "Finely chop the dark chocolate.",
              "Heat milk in a saucepan over medium heat until it begins to steam — do not boil.",
              "Whisk in the cocoa powder and sugar until dissolved.",
              "Add the chopped chocolate and stir constantly until completely melted and smooth.",
              "Add a pinch of salt and vanilla extract.",
              "Continue heating gently for 2 more minutes, whisking to create a frothy texture.",
              "Pour into mugs.",
              "Top with whipped cream and marshmallows.",
              "For a Mexican twist, add a pinch of cinnamon and cayenne pepper."
            ],
          },
        ],
      },
    ,
      {
        name: "Smoothies",
        tips: "Freeze bananas for creaminess without ice. Add liquid first, then soft ingredients, then frozen last. Blend in stages.",
        cookingMethods: ["Blending", "Layering (smoothie bowls)", "Freezing into popsicles"],
        storageInfo: "Best consumed immediately. Fridge for up to 24 hours.",
        recipes: [
          {
            name: "Berry Protein Smoothie",
            servings: "1",
            prepTime: "5 min",
            cookTime: "0 min",
            ingredients: [
              "1 frozen banana",
              "1 cup mixed frozen berries",
              "1 cup milk or plant milk",
              "1 scoop protein powder",
              "1 tbsp peanut butter",
              "1 tbsp honey",
              "Handful of spinach (optional)"
            ],
            steps: [
              "Add milk to the blender first — liquid on the bottom helps blending.",
              "Add peanut butter and honey.",
              "Add spinach if using — it blends to invisible.",
              "Add the frozen banana broken into chunks.",
              "Add frozen berries and protein powder.",
              "Blend on low speed first to break up frozen fruit.",
              "Increase to high speed and blend for 30 to 60 seconds until completely smooth.",
              "Check consistency — add more milk if too thick, more frozen fruit if too thin.",
              "Pour into a glass and enjoy immediately."
            ],
          },
          {
            name: "Tropical Green Smoothie",
            servings: "1",
            prepTime: "5 min",
            cookTime: "0 min",
            ingredients: [
              "1 cup frozen mango chunks",
              "1/2 cup frozen pineapple",
              "1 cup coconut water",
              "Big handful of spinach",
              "1/2 banana",
              "1 tbsp chia seeds",
              "Juice of half a lime"
            ],
            steps: [
              "Pour coconut water into the blender.",
              "Add the spinach and blend until smooth — about 15 seconds.",
              "Add frozen mango, frozen pineapple, and banana.",
              "Add chia seeds and lime juice.",
              "Blend on high for 45 seconds until smooth and creamy.",
              "The color should be bright green with no visible leaf bits.",
              "Pour into a glass and drink immediately.",
              "Garnish with a lime wheel if serving to guests."
            ],
          },
        ],
      },
    ,
      {
        name: "Lassi (Indian Yogurt Drink)",
        tips: "Use thick, full-fat yogurt for the creamiest result. Chill the yogurt beforehand. Blend well to remove lumps.",
        cookingMethods: ["Blending", "Churning"],
        storageInfo: "Best consumed immediately. Fridge for a few hours.",
        recipes: [
          {
            name: "Mango Lassi",
            servings: "2",
            prepTime: "5 min",
            cookTime: "0 min",
            ingredients: [
              "1 ripe mango (or 1 cup frozen mango)",
              "1 cup thick yogurt",
              "1/2 cup cold milk",
              "2 tbsp sugar or honey",
              "1/4 tsp cardamom powder",
              "Ice cubes",
              "Saffron strands (optional)"
            ],
            steps: [
              "Peel and chop the mango, discarding the pit.",
              "Add mango, yogurt, milk, and sugar to a blender.",
              "Add cardamom powder.",
              "Blend until completely smooth and frothy.",
              "Taste and adjust sweetness.",
              "Add ice cubes and blend again briefly.",
              "Pour into tall glasses.",
              "Garnish with a few saffron strands on top if desired.",
              "Serve cold as a refreshing accompaniment to spicy food."
            ],
          },
          {
            name: "Sweet Lassi",
            servings: "2",
            prepTime: "5 min",
            cookTime: "0 min",
            ingredients: [
              "1.5 cups thick yogurt",
              "1/2 cup cold water",
              "3 tbsp sugar",
              "1/4 tsp cardamom powder",
              "Ice cubes",
              "Rose water 1 tsp (optional)",
              "Chopped pistachios for garnish"
            ],
            steps: [
              "Add yogurt, cold water, and sugar to a blender.",
              "Add cardamom powder and rose water if using.",
              "Blend until smooth and frothy, about 30 seconds.",
              "Add ice cubes and blend briefly to chill.",
              "Pour into glasses.",
              "Garnish with chopped pistachios.",
              "Serve immediately."
            ],
          },
        ],
      },
    ],
  },
  {
    id: "indian",
    title: "Indian Foods",
    emoji: "🍛",
    description: "Rich curries, biryanis, dosas, and traditional Indian dishes with aromatic spices.",
    color: "bg-primary/15",
    items: [
      {
        name: "Butter Chicken (Murgh Makhani)",
        tips: "Marinate chicken overnight for best flavor. Use kasuri methi (dried fenugreek leaves) for authentic taste.",
        cookingMethods: ["Tandoor-style", "Pan-searing then simmering", "Oven roasting"],
        storageInfo: "Fridge 3–4 days. Freezes well for up to 3 months.",
        recipes: [
          {
            name: "Classic Butter Chicken",
            servings: "4",
            prepTime: "30 min + marinating",
            cookTime: "40 min",
            ingredients: [
              "500g chicken thighs, boneless",
              "1 cup yogurt",
              "2 tbsp lemon juice",
              "2 tsp red chili powder",
              "1 tsp turmeric",
              "2 tsp garam masala",
              "400g canned tomatoes",
              "4 tbsp butter",
              "1 cup heavy cream",
              "1 tbsp ginger-garlic paste",
              "1 tsp kasuri methi (dried fenugreek leaves)",
              "Salt and sugar to taste"
            ],
            steps: [
              "Cut chicken into bite-sized pieces and place in a bowl.",
              "Add yogurt, lemon juice, red chili powder, turmeric, and 1 teaspoon garam masala. Mix well.",
              "Cover and marinate in the refrigerator for at least 1 hour, ideally overnight.",
              "Heat 2 tablespoons of butter in a large pan over high heat.",
              "Add the marinated chicken pieces and cook for 3 to 4 minutes per side until charred spots appear.",
              "Remove the chicken and set aside.",
              "In the same pan, add the remaining 2 tablespoons of butter.",
              "Add ginger-garlic paste and sauté for 1 minute until fragrant.",
              "Pour in the canned tomatoes and cook for 10 minutes, stirring occasionally, until the sauce thickens.",
              "Use an immersion blender or regular blender to make the sauce smooth.",
              "Return the sauce to the pan and add the remaining garam masala.",
              "Add the heavy cream and stir to combine into a rich orange sauce.",
              "Add the cooked chicken pieces back into the sauce.",
              "Simmer on low heat for 10 to 15 minutes until the chicken is cooked through.",
              "Crush the kasuri methi between your palms and sprinkle over the curry.",
              "Add salt and a pinch of sugar to balance the flavors.",
              "Serve hot with naan bread or steamed basmati rice."
            ],
          }
        ],
      },
      {
        name: "Biryani",
        tips: "Use aged basmati rice for longer grains. Layer the rice and meat — never mix completely. Dum cooking (sealed pot) is key.",
        cookingMethods: ["Dum (slow-steaming)", "Layering and baking"],
        storageInfo: "Best fresh. Fridge 2–3 days. Reheat with a splash of water.",
        recipes: [
          {
            name: "Hyderabadi Chicken Biryani",
            servings: "6",
            prepTime: "45 min",
            cookTime: "60 min",
            ingredients: [
              "500g chicken, on the bone",
              "500g basmati rice, soaked 30 min",
              "2 large onions, thinly sliced",
              "1 cup yogurt",
              "2 tbsp ginger-garlic paste",
              "2 tsp biryani masala",
              "1 tsp turmeric",
              "2 tsp red chili powder",
              "Whole spices: 4 cardamom, 4 cloves, 1 cinnamon stick, 2 bay leaves",
              "Pinch of saffron soaked in 3 tbsp warm milk",
              "Fresh mint and cilantro",
              "4 tbsp ghee or oil",
              "Salt to taste"
            ],
            steps: [
              "Wash and soak the basmati rice in water for 30 minutes, then drain.",
              "Slice the onions thinly and fry in ghee until deep golden brown. Remove half for garnishing later.",
              "To the remaining onions in the pan, add ginger-garlic paste and sauté for 2 minutes.",
              "Add the chicken pieces and cook for 5 minutes until they change color.",
              "Add yogurt, biryani masala, turmeric, red chili powder, and salt. Mix well.",
              "Cook the chicken in this masala on medium heat for 15 minutes until nearly done.",
              "Meanwhile, boil a large pot of water with the whole spices and salt.",
              "Add the soaked rice and cook until it is 70 percent done — about 5 to 6 minutes. The rice should still have a bite.",
              "Drain the rice and set aside.",
              "Layer the partially cooked rice over the chicken masala in the pot.",
              "Drizzle the saffron milk over the rice in lines.",
              "Scatter fresh mint leaves, cilantro, and the reserved fried onions on top.",
              "Dot with small pieces of butter or ghee.",
              "Seal the pot tightly with aluminum foil and then place the lid on top.",
              "Cook on high heat for 3 minutes, then reduce to the lowest heat and cook for 25 minutes.",
              "Do not open the lid during this time — the steam cooks the biryani perfectly.",
              "Turn off the heat and let it rest for 5 minutes still sealed.",
              "Gently mix the layers from the bottom when serving. Serve with raita."
            ],
          }
        ]
      },
      {
        name: "Dal Tadka (Lentil Curry)",
        tips: "Toor dal or moong dal work best. The tadka (tempering) at the end is what gives this dish its signature flavor.",
        cookingMethods: ["Pressure cooking", "Slow simmering", "Tempering (tadka)"],
        storageInfo: "Fridge 4–5 days. Freezes well.",
        recipes: [
          {
            name: "Dal Tadka",
            servings: "4",
            prepTime: "10 min",
            cookTime: "30 min",
            ingredients: [
              "1 cup toor dal (split pigeon peas)",
              "3 cups water",
              "1 tsp turmeric",
              "2 tomatoes, chopped",
              "Salt to taste",
              "For tadka: 2 tbsp ghee, 1 tsp cumin seeds, 1 tsp mustard seeds, 2 dried red chilies, 4 cloves garlic sliced, 1 onion chopped, curry leaves"
            ],
            steps: [
              "Wash the toor dal thoroughly until the water runs clear.",
              "Add dal, 3 cups of water, turmeric, and salt to a pressure cooker or heavy pot.",
              "Pressure cook for 3 whistles, or simmer in a pot for 25 to 30 minutes until the dal is soft and mushy.",
              "Once cooked, mash the dal with a spoon or whisk until smooth.",
              "Add the chopped tomatoes to the dal and simmer for 5 more minutes.",
              "Adjust the consistency with water — it should be like a thick soup.",
              "For the tadka: heat ghee in a small pan over medium heat.",
              "Add cumin seeds and mustard seeds. Let them splutter for 10 seconds.",
              "Add dried red chilies, sliced garlic, and curry leaves. Fry for 30 seconds.",
              "Add the chopped onion and fry until golden brown, about 3 to 4 minutes.",
              "Pour this hot tadka directly over the cooked dal.",
              "Stir once and cover the pot for 2 minutes to let the flavors meld.",
              "Garnish with fresh cilantro and serve with steamed rice or roti."
            ],
          }
        ],
      },
      {
        name: "Palak Paneer (Spinach & Cottage Cheese)",
        tips: "Blanch spinach to keep the bright green color. Don't overcook the paneer — it becomes rubbery.",
        cookingMethods: ["Blanching and blending", "Sautéing", "Simmering"],
        storageInfo: "Fridge 3–4 days. Not ideal for freezing as paneer texture changes.",
        recipes: [
          {
            name: "Palak Paneer",
            servings: "4",
            prepTime: "15 min",
            cookTime: "25 min",
            ingredients: [
              "300g paneer, cubed",
              "500g fresh spinach",
              "1 onion, chopped",
              "2 tomatoes, chopped",
              "1 tbsp ginger-garlic paste",
              "2 green chilies",
              "1 tsp cumin seeds",
              "1 tsp garam masala",
              "Half cup cream",
              "2 tbsp oil or butter",
              "Salt to taste"
            ],
            steps: [
              "Bring a large pot of water to a boil.",
              "Add the spinach leaves and blanch for 2 minutes.",
              "Immediately transfer the spinach to a bowl of ice water to stop cooking and retain the green color.",
              "Drain and blend the spinach into a smooth puree. Set aside.",
              "Cut the paneer into 1-inch cubes.",
              "Lightly fry the paneer cubes in oil until golden on all sides. Set aside on a paper towel.",
              "In the same pan, heat oil or butter over medium heat.",
              "Add cumin seeds and let them splutter.",
              "Add chopped onion and sauté until translucent, about 3 to 4 minutes.",
              "Add ginger-garlic paste and green chilies. Cook for 1 minute.",
              "Add chopped tomatoes and cook until they soften, about 5 minutes.",
              "Pour in the spinach puree and stir to combine.",
              "Add garam masala, salt, and simmer for 5 minutes.",
              "Add the fried paneer cubes and stir gently.",
              "Pour in the cream and simmer for 3 more minutes.",
              "Serve hot with naan, roti, or jeera rice."
            ],
          }
        ],
      },
      {
        name: "Masala Dosa",
        tips: "Batter needs to ferment 8–12 hours. Spread thin for crispy dosa. The pan should be hot then reduced to medium.",
        cookingMethods: ["Fermenting", "Pan-frying on a flat griddle (tawa)"],
        storageInfo: "Batter keeps in fridge 3–4 days. Best eaten fresh.",
        recipes: [
          {
            name: "Masala Dosa with Potato Filling",
            servings: "8 dosas",
            prepTime: "8 hours (fermentation)",
            cookTime: "30 min",
            ingredients: [
              "For batter: 2 cups rice, half cup urad dal, half tsp fenugreek seeds, salt, water",
              "For filling: 4 boiled potatoes, 1 onion sliced, 1 tsp mustard seeds, 1 tsp cumin seeds, 2 green chilies, 1 tsp turmeric, curry leaves, 2 tbsp oil, salt",
              "Oil for cooking dosas"
            ],
            steps: [
              "Soak rice and urad dal with fenugreek seeds separately for 6 hours.",
              "Grind the urad dal first until fluffy and light. Then grind the rice until smooth.",
              "Mix both batters together, add salt, and let it ferment overnight in a warm place for 8 to 12 hours.",
              "The batter should double in size and smell slightly sour when ready.",
              "For the potato filling: heat oil in a pan, add mustard seeds and cumin seeds.",
              "When they splutter, add curry leaves, sliced onion, and green chilies.",
              "Sauté until onion is golden, then add turmeric.",
              "Add the boiled and mashed potatoes. Mix well and season with salt.",
              "Cook for 3 to 4 minutes, stirring to combine. Set aside.",
              "Heat a flat griddle or tawa on high heat until very hot.",
              "Reduce heat to medium. Pour a ladleful of batter in the center.",
              "Quickly spread the batter in a circular motion from center outward to make a thin crepe.",
              "Drizzle oil around the edges and on the surface.",
              "Cook until the bottom turns golden brown and crispy, about 2 minutes.",
              "Place a spoonful of the potato filling in the center of the dosa.",
              "Fold the dosa over the filling.",
              "Serve immediately with coconut chutney and sambar."
            ],
          }
        ],
      },
      {
        name: "Chole (Chickpea Curry)",
        tips: "Soak dried chickpeas overnight. Canned chickpeas work in a pinch. Tea bag while boiling chickpeas gives dark color.",
        cookingMethods: ["Pressure cooking", "Slow simmering"],
        storageInfo: "Fridge 4–5 days. Freezes excellently.",
        recipes: [
          {
            name: "Punjabi Chole",
            servings: "4",
            prepTime: "8 hours (soaking)",
            cookTime: "45 min",
            ingredients: [
              "2 cups dried chickpeas, soaked overnight",
              "2 large onions, finely chopped",
              "3 tomatoes, pureed",
              "2 tbsp ginger-garlic paste",
              "2 tsp chole masala",
              "1 tsp cumin seeds",
              "1 tsp turmeric",
              "1 tsp red chili powder",
              "1 tsp amchur (dry mango powder)",
              "3 tbsp oil",
              "Fresh cilantro and ginger for garnish",
              "Salt to taste"
            ],
            steps: [
              "Drain the soaked chickpeas and add to a pressure cooker with fresh water and salt.",
              "Pressure cook for 6 to 7 whistles until the chickpeas are soft but not mushy.",
              "Drain, reserving the cooking liquid.",
              "Heat oil in a large heavy-bottomed pan over medium heat.",
              "Add cumin seeds and let them splutter.",
              "Add the finely chopped onions and cook until deep golden brown. This takes 8 to 10 minutes.",
              "Add ginger-garlic paste and cook for 2 minutes.",
              "Add the tomato puree, turmeric, red chili powder, and chole masala.",
              "Cook the masala, stirring frequently, until oil separates from the edges. About 8 to 10 minutes.",
              "Add the cooked chickpeas and stir well to coat them in the masala.",
              "Add some reserved cooking liquid to get your desired gravy consistency.",
              "Simmer on low heat for 15 minutes so the chickpeas absorb the flavors.",
              "Mash a few chickpeas against the side of the pan to thicken the gravy.",
              "Add amchur powder and adjust salt.",
              "Garnish with fresh cilantro and thin ginger juliennes.",
              "Serve hot with bhatura, poori, or steamed rice."
            ],
          }
        ],
      },
      {
        name: "Samosa",
        tips: "The dough should be stiff, not soft. Fry on medium heat — too hot and the outside burns before the inside cooks.",
        cookingMethods: ["Deep frying", "Baking"],
        storageInfo: "Fridge 3 days. Freeze uncooked for up to 2 months.",
        recipes: [
          {
            name: "Classic Potato Samosa",
            servings: "12 samosas",
            prepTime: "30 min",
            cookTime: "30 min",
            ingredients: [
              "For dough: 2 cups all-purpose flour, 4 tbsp oil, half tsp salt, water as needed",
              "For filling: 4 boiled potatoes, 1 cup green peas, 1 tsp cumin seeds, 1 tsp garam masala, 1 tsp amchur, 2 green chilies, 1 inch ginger grated, 2 tbsp oil, salt",
              "Oil for deep frying"
            ],
            steps: [
              "Make the dough: mix flour, oil, and salt. Add water gradually to form a stiff dough. Knead well.",
              "Cover the dough and rest for 30 minutes.",
              "For the filling: heat oil in a pan and add cumin seeds.",
              "Add grated ginger and green chilies, sauté for 30 seconds.",
              "Add green peas and cook for 2 minutes.",
              "Add the boiled and roughly mashed potatoes.",
              "Season with garam masala, amchur, and salt. Mix well and let it cool completely.",
              "Divide the dough into 6 equal balls.",
              "Roll each ball into an oval shape and cut it in half to make two semicircles.",
              "Form each semicircle into a cone by bringing the straight edges together and sealing with water.",
              "Fill the cone with the potato mixture, about 2 tablespoons.",
              "Seal the top edge by pressing with a fork or pinching together.",
              "Heat oil for deep frying to 160 degrees Celsius or 325 degrees Fahrenheit. The oil should not be too hot.",
              "Gently slide in 2 to 3 samosas at a time.",
              "Fry on medium-low heat for 8 to 10 minutes, turning occasionally, until golden brown and crispy.",
              "Drain on paper towels.",
              "Serve hot with mint chutney and tamarind chutney."
            ],
          }
        ],
      },
      {
        name: "Tandoori Chicken",
        tips: "Make deep cuts in the chicken so the marinade penetrates. Yogurt tenderizes the meat. High heat is essential.",
        cookingMethods: ["Tandoor (clay oven)", "Oven roasting", "Grilling"],
        storageInfo: "Fridge 3–4 days. Freezes well marinated.",
        recipes: [
          {
            name: "Tandoori Chicken",
            servings: "4",
            prepTime: "4 hours (marinating)",
            cookTime: "35 min",
            ingredients: [
              "1 whole chicken, cut into pieces (or 8 pieces legs and thighs)",
              "1 cup thick yogurt",
              "2 tbsp lemon juice",
              "2 tbsp tandoori masala",
              "1 tbsp Kashmiri red chili powder (for color without too much heat)",
              "1 tbsp ginger-garlic paste",
              "1 tsp cumin powder",
              "1 tsp garam masala",
              "2 tbsp mustard oil or regular oil",
              "Salt to taste",
              "Lemon wedges and onion rings for serving"
            ],
            steps: [
              "Make 2 to 3 deep cuts on each piece of chicken so the marinade penetrates deep.",
              "Rub lemon juice and salt into the chicken. Let it sit for 15 minutes.",
              "In a bowl, mix yogurt, tandoori masala, Kashmiri chili powder, ginger-garlic paste, cumin, garam masala, and oil.",
              "Coat each chicken piece thoroughly with this marinade, pushing it into the cuts.",
              "Cover and refrigerate for at least 4 hours. Overnight is ideal.",
              "Preheat your oven to the highest setting, about 250 degrees Celsius or 475 degrees Fahrenheit.",
              "Place a wire rack over a baking tray lined with foil.",
              "Arrange the marinated chicken pieces on the rack, shaking off excess marinade.",
              "Roast for 20 minutes on one side.",
              "Flip the pieces and roast for another 10 to 15 minutes until charred and cooked through.",
              "For extra char, broil on high for the last 2 to 3 minutes, watching carefully.",
              "The chicken should have blackened spots and the juices should run clear.",
              "Squeeze fresh lemon juice over the tandoori chicken.",
              "Serve with onion rings, mint chutney, and naan bread."
            ],
          }
        ],
      },
      {
        name: "Roti (Indian Flatbread)",
        tips: "Knead dough well for soft rotis. Rest the dough for at least 15 minutes. Roll evenly for uniform cooking.",
        cookingMethods: ["Tawa (flat griddle)", "Direct flame puffing"],
        storageInfo: "Best eaten fresh. Wrap in cloth to keep soft for a few hours.",
        recipes: [
          {
            name: "Soft Roti / Chapati",
            servings: "8 rotis",
            prepTime: "20 min + resting",
            cookTime: "20 min",
            ingredients: [
              "2 cups whole wheat flour (atta)",
              "3/4 cup warm water",
              "1 tsp salt",
              "1 tsp oil or ghee",
              "Extra flour for dusting"
            ],
            steps: [
              "Add whole wheat flour and salt to a large mixing bowl.",
              "Add oil or ghee and mix with your fingers until the flour feels crumbly.",
              "Gradually add warm water, a little at a time, mixing with your hand.",
              "Knead the dough for 8 to 10 minutes until it is smooth, soft, and pliable.",
              "Cover with a damp cloth and rest for at least 15 to 30 minutes.",
              "Divide the dough into 8 equal-sized balls.",
              "Dust a ball with flour and roll it into a thin circle, about 6 to 7 inches in diameter.",
              "Heat a tawa or flat griddle over medium-high heat.",
              "Place the rolled roti on the hot tawa.",
              "Cook for 30 seconds until you see small bubbles forming on the surface.",
              "Flip the roti and cook the other side for 30 seconds.",
              "Using tongs, place the roti directly on an open flame for a few seconds on each side — it should puff up like a balloon.",
              "If you don't have a gas flame, press gently with a cloth on the tawa to encourage puffing.",
              "Brush with ghee and serve hot alongside any curry or dal."
            ],
          }
        ],
      },
      {
        name: "Idli (Steamed Rice Cakes)",
        tips: "Fermentation is key — batter must double in size. Urad dal gives fluffiness. Use idli molds greased with oil.",
        cookingMethods: ["Steaming in idli molds", "Fermentation"],
        storageInfo: "Batter keeps in fridge 3–4 days. Idlis best eaten fresh.",
        recipes: [
          {
            name: "Soft Idli",
            servings: "12 idlis",
            prepTime: "8 hours (fermentation)",
            cookTime: "15 min",
            ingredients: [
              "2 cups idli rice (parboiled rice)",
              "1 cup whole urad dal (black gram, skinned)",
              "1/2 tsp fenugreek seeds",
              "Salt to taste",
              "Water for grinding",
              "Oil for greasing molds"
            ],
            steps: [
              "Wash and soak the idli rice in water for 4 to 6 hours.",
              "Wash and soak the urad dal with fenugreek seeds separately for 4 to 6 hours.",
              "Grind the urad dal first with minimal water until it becomes a fluffy, smooth paste. This takes about 15 minutes in a wet grinder.",
              "Grind the rice next with minimal water until it has a slightly grainy texture — not completely smooth.",
              "Combine both batters in a large vessel. The vessel should be big enough for the batter to double.",
              "Add salt and mix well with your hand — the warmth of your hand helps fermentation.",
              "Cover loosely and keep in a warm place for 8 to 12 hours until the batter doubles in size and smells slightly sour.",
              "Gently stir the fermented batter without deflating it too much.",
              "Grease the idli molds with a few drops of oil.",
              "Pour batter into each mold, filling about three-quarters full.",
              "Bring water to a boil in the idli steamer or a large pot with a stand.",
              "Place the idli molds in the steamer and cover tightly.",
              "Steam for 10 to 12 minutes on medium heat.",
              "Check if done by inserting a toothpick — it should come out clean.",
              "Let them cool for a minute, then scoop out with a wet spoon.",
              "Serve hot with coconut chutney and sambar."
            ],
          }
        ],
      },
      {
        name: "Pav Bhaji",
        tips: "Mash vegetables very well for smooth bhaji. Use lots of butter — it's what makes it authentic. Toast the pav on butter until crispy.",
        cookingMethods: ["Mashing and simmering", "Toasting bread on griddle"],
        storageInfo: "Bhaji keeps in fridge 3–4 days. Freezes well.",
        recipes: [
          {
            name: "Mumbai Style Pav Bhaji",
            servings: "4",
            prepTime: "15 min",
            cookTime: "30 min",
            ingredients: [
              "4 potatoes, boiled and mashed",
              "1 cup cauliflower, finely chopped",
              "1/2 cup green peas",
              "2 large onions, finely chopped",
              "3 tomatoes, chopped",
              "1 capsicum (bell pepper), finely chopped",
              "3 tbsp pav bhaji masala",
              "1 tsp red chili powder",
              "1 tsp turmeric",
              "4 tbsp butter (plus extra for pav)",
              "Salt to taste",
              "8 pav (dinner rolls)",
              "Lemon wedges, chopped onion, cilantro for garnish"
            ],
            steps: [
              "Boil potatoes, cauliflower, and green peas together until soft. Drain and mash roughly.",
              "Heat 2 tablespoons of butter in a large flat pan or tawa over medium heat.",
              "Add the chopped onions and sauté until they turn golden brown, about 5 minutes.",
              "Add the chopped capsicum and cook for 2 minutes.",
              "Add the chopped tomatoes and cook until they become soft and mushy, about 5 minutes.",
              "Add pav bhaji masala, red chili powder, turmeric, and salt. Mix well.",
              "Cook the masala for 2 minutes until fragrant.",
              "Add the mashed potato and vegetable mixture to the pan.",
              "Mix everything together and mash further with a potato masher on the pan.",
              "Add about half a cup of water to get the right consistency — not too thick, not too thin.",
              "Let it simmer for 10 minutes, mashing and stirring occasionally.",
              "Add 2 more tablespoons of butter and mix it in.",
              "For the pav: slice each pav horizontally without separating completely.",
              "Heat butter on a flat pan and toast the pav on both sides until golden and crispy.",
              "Serve the bhaji on a plate topped with a pat of butter.",
              "Place the toasted pav alongside.",
              "Garnish with chopped onion, cilantro, and a lemon wedge. Squeeze lemon before eating."
            ],
          }
        ],
      },
      {
        name: "Rajma (Kidney Bean Curry)",
        tips: "Soak rajma overnight — they take long to cook. Pressure cooker is essential. The gravy should be thick and rich.",
        cookingMethods: ["Pressure cooking", "Slow simmering"],
        storageInfo: "Fridge 4–5 days. Freezes excellently for months.",
        recipes: [
          {
            name: "Rajma Chawal (Kidney Bean Curry with Rice)",
            servings: "4",
            prepTime: "8 hours (soaking)",
            cookTime: "45 min",
            ingredients: [
              "1.5 cups dried rajma (kidney beans), soaked overnight",
              "2 large onions, finely chopped",
              "3 tomatoes, pureed",
              "1 tbsp ginger-garlic paste",
              "2 tsp rajma masala or chole masala",
              "1 tsp cumin seeds",
              "1 tsp turmeric",
              "1 tsp red chili powder",
              "1 tsp garam masala",
              "2 tbsp oil or ghee",
              "Fresh cilantro for garnish",
              "Salt to taste",
              "Steamed basmati rice for serving"
            ],
            steps: [
              "Drain the overnight-soaked rajma and rinse well.",
              "Add rajma to a pressure cooker with 4 cups of fresh water and half a teaspoon of salt.",
              "Pressure cook on high for 7 to 8 whistles until the beans are completely soft. They should mash easily between your fingers.",
              "Drain, reserving all the cooking liquid — you will need it for the gravy.",
              "Heat oil or ghee in a heavy-bottomed pan over medium heat.",
              "Add cumin seeds and let them splutter for 10 seconds.",
              "Add the finely chopped onions and cook, stirring often, until deep golden brown. This takes about 8 to 10 minutes. Don't rush this step.",
              "Add ginger-garlic paste and cook for 2 minutes until the raw smell disappears.",
              "Add the tomato puree, turmeric, red chili powder, and rajma masala.",
              "Cook the masala on medium heat, stirring frequently, until the oil starts separating from the sides. About 8 to 10 minutes.",
              "Add the cooked rajma to the masala and stir well to coat every bean.",
              "Add the reserved cooking liquid — about 1 to 1.5 cups — to create a thick gravy.",
              "Bring to a boil, then reduce heat and simmer for 15 to 20 minutes. The gravy will thicken as the beans release starch.",
              "Mash a few beans against the side of the pan with the back of your spoon to thicken the gravy further.",
              "Add garam masala and adjust salt.",
              "Garnish generously with fresh cilantro.",
              "Serve hot over steamed basmati rice. Rajma chawal is a classic comfort food combination."
            ],
          }
        ],
      }
    ,
      {
        name: "Aloo Gobi (Potato Cauliflower Curry)",
        tips: "Cut vegetables evenly for uniform cooking. Don't overcook — they should hold their shape. Dry curry style is traditional.",
        cookingMethods: ["Dry frying", "Simmering", "Pressure cooking"],
        storageInfo: "Fridge 3-4 days. Freezes okay.",
        recipes: [
          {
            name: "Aloo Gobi",
            servings: "4",
            prepTime: "15 min",
            cookTime: "25 min",
            ingredients: [
              "3 potatoes cubed",
              "1 small cauliflower in florets",
              "1 onion chopped",
              "2 tomatoes chopped",
              "1 tsp cumin seeds",
              "1 tsp turmeric",
              "1 tsp coriander powder",
              "1/2 tsp red chili powder",
              "1 tsp garam masala",
              "2 tbsp oil",
              "Fresh cilantro",
              "Salt"
            ],
            steps: [
              "Cut potatoes into 1-inch cubes and break cauliflower into small florets.",
              "Heat oil in a large pan or kadai over medium heat.",
              "Add cumin seeds and let them splutter.",
              "Add chopped onion and cook until golden, about 5 minutes.",
              "Add chopped tomatoes, turmeric, coriander powder, and red chili powder.",
              "Cook until tomatoes soften and oil separates, about 5 minutes.",
              "Add the potato cubes and stir to coat with the masala.",
              "Cover and cook for 10 minutes on low heat, stirring occasionally.",
              "Add cauliflower florets and salt. Mix gently.",
              "Cover and cook for another 10 minutes until both vegetables are tender.",
              "Sprinkle garam masala and stir.",
              "Garnish with fresh cilantro and serve with roti or rice."
            ],
          },
        ],
      },
    ,
      {
        name: "Paneer Butter Masala",
        tips: "Fry paneer until golden for better texture. Cashew paste makes the gravy rich. Use kasuri methi for authentic restaurant taste.",
        cookingMethods: ["Pan-frying paneer", "Simmering in gravy"],
        storageInfo: "Fridge 3-4 days. Not ideal for freezing.",
        recipes: [
          {
            name: "Restaurant-Style Paneer Butter Masala",
            servings: "4",
            prepTime: "15 min",
            cookTime: "25 min",
            ingredients: [
              "300g paneer cubed",
              "2 onions chopped",
              "3 tomatoes chopped",
              "10 cashews soaked",
              "1 tbsp ginger-garlic paste",
              "2 tsp red chili powder",
              "1 tsp garam masala",
              "1 tsp kasuri methi",
              "3 tbsp butter",
              "1/2 cup cream",
              "1 tsp sugar",
              "Salt"
            ],
            steps: [
              "Soak cashews in warm water for 15 minutes, then blend into a smooth paste.",
              "Lightly fry paneer cubes in butter until golden on all sides. Set aside.",
              "In the same pan, add 2 tablespoons butter.",
              "Sauté chopped onions until golden brown.",
              "Add ginger-garlic paste and cook for 1 minute.",
              "Add chopped tomatoes and cook until very soft, about 8 minutes.",
              "Let the mixture cool slightly, then blend into a smooth puree.",
              "Strain the puree through a sieve for a silky-smooth gravy.",
              "Return the strained gravy to the pan.",
              "Add red chili powder, cashew paste, and salt. Simmer for 5 minutes.",
              "Add cream and sugar, stir to combine.",
              "Add the fried paneer cubes.",
              "Crush kasuri methi between your palms and add to the curry.",
              "Simmer for 3 minutes to let the paneer absorb flavors.",
              "Finish with a tablespoon of butter on top.",
              "Serve hot with naan or jeera rice."
            ],
          },
        ],
      },
    ,
      {
        name: "Chicken Tikka Masala",
        tips: "Char the chicken well for smoky flavor. The gravy should be thick and creamy. Adjust spice level to your taste.",
        cookingMethods: ["Grilling or broiling chicken", "Simmering in masala gravy"],
        storageInfo: "Fridge 3-4 days. Freezes well.",
        recipes: [
          {
            name: "Chicken Tikka Masala",
            servings: "4",
            prepTime: "30 min + marinating",
            cookTime: "35 min",
            ingredients: [
              "500g chicken breast cubed",
              "1 cup yogurt",
              "2 tbsp tikka masala spice",
              "1 tbsp lemon juice",
              "For gravy: 2 onions, 3 tomatoes, 1 tbsp ginger-garlic paste, 2 tsp garam masala, 1 tsp turmeric, 1 cup cream, 3 tbsp butter, cilantro, salt"
            ],
            steps: [
              "Cut chicken into bite-sized cubes.",
              "Mix yogurt, tikka masala spice, and lemon juice.",
              "Marinate the chicken for at least 1 hour, ideally overnight.",
              "Thread chicken onto skewers and broil or grill on high for 5 minutes per side until charred.",
              "For the gravy: melt butter and sauté chopped onions until deep golden.",
              "Add ginger-garlic paste and cook 2 minutes.",
              "Add chopped tomatoes and cook until completely soft.",
              "Blend the mixture smooth and strain through a sieve.",
              "Return to pan and add turmeric, garam masala, and salt.",
              "Simmer for 10 minutes.",
              "Add cream and stir to combine into a rich orange sauce.",
              "Add the grilled chicken pieces to the sauce.",
              "Simmer for 10 minutes.",
              "Garnish with cream drizzle and fresh cilantro.",
              "Serve with basmati rice or warm naan."
            ],
          },
        ],
      },
    ,
      {
        name: "Gulab Jamun (Indian Sweet)",
        tips: "Knead dough gently — overworking makes them hard. Fry on low heat for even cooking inside. Soak warm jamuns in warm syrup.",
        cookingMethods: ["Deep frying", "Soaking in sugar syrup"],
        storageInfo: "Room temp 2-3 days. Fridge for a week. Serve warm.",
        recipes: [
          {
            name: "Gulab Jamun",
            servings: "20 pieces",
            prepTime: "20 min",
            cookTime: "30 min",
            ingredients: [
              "1 cup milk powder",
              "1/4 cup all-purpose flour",
              "1/4 tsp baking soda",
              "2 tbsp ghee",
              "Milk as needed for dough",
              "Oil for deep frying",
              "For syrup: 1.5 cups sugar, 1.5 cups water, 4 cardamom pods, 1 tsp rose water, pinch of saffron"
            ],
            steps: [
              "Make the syrup first: boil sugar and water until sugar dissolves.",
              "Add crushed cardamom pods and simmer for 5 minutes until slightly sticky.",
              "Add rose water and saffron. Set aside and keep warm.",
              "Mix milk powder, flour, and baking soda in a bowl.",
              "Add ghee and rub into the dry ingredients.",
              "Add milk gradually, a teaspoon at a time, and knead into a soft smooth dough.",
              "The dough should be soft like play dough — not sticky, not dry.",
              "Let the dough rest for 10 minutes.",
              "Divide into 20 small portions and roll into smooth crack-free balls.",
              "If there are cracks, add a tiny drop of milk and re-roll.",
              "Heat oil for deep frying to 140 degrees Celsius or 280 degrees Fahrenheit — low temperature is key.",
              "Gently slide 4-5 balls into the oil.",
              "Fry on very low heat, stirring gently, for 6-8 minutes until deep golden brown on all sides.",
              "They should cook evenly from outside to inside.",
              "Remove and immediately place into the warm sugar syrup.",
              "Let them soak for at least 2 hours — they will absorb the syrup and double in size.",
              "Serve warm, garnished with chopped pistachios."
            ],
          },
        ],
      },
    ,
      {
        name: "Vegetable Biryani",
        tips: "Use a variety of vegetables for color and texture. Don't skip the fried onions — they add sweetness. Layer, don't mix.",
        cookingMethods: ["Dum cooking (sealed pot)", "Layering"],
        storageInfo: "Fridge 2-3 days. Reheat with a splash of water.",
        recipes: [
          {
            name: "Vegetable Dum Biryani",
            servings: "6",
            prepTime: "30 min",
            cookTime: "45 min",
            ingredients: [
              "2 cups basmati rice soaked 30 min",
              "2 potatoes cubed",
              "1 cup cauliflower florets",
              "1 cup green beans cut",
              "1 cup green peas",
              "2 carrots cubed",
              "2 large onions sliced",
              "1 cup yogurt",
              "2 tbsp biryani masala",
              "1 tsp turmeric",
              "Whole spices: bay leaf, cardamom, cinnamon, cloves",
              "Saffron in 3 tbsp warm milk",
              "Fresh mint and cilantro",
              "3 tbsp ghee",
              "Salt"
            ],
            steps: [
              "Wash and soak basmati rice for 30 minutes.",
              "Fry sliced onions in ghee until deep golden brown. Remove half for garnishing.",
              "To the remaining onions, add all the vegetables and sauté for 5 minutes.",
              "Add yogurt, biryani masala, turmeric, and salt. Mix well.",
              "Cook the vegetable masala on medium heat for 10 minutes.",
              "Meanwhile, boil water with whole spices and salt.",
              "Add soaked rice and cook until 70 percent done — about 5 minutes.",
              "Drain the rice.",
              "Layer the partially cooked rice over the vegetable masala.",
              "Drizzle saffron milk over the rice in lines.",
              "Scatter mint, cilantro, and reserved fried onions on top.",
              "Dot with ghee.",
              "Seal the pot tightly with foil and lid.",
              "Cook on high for 3 minutes, then lowest heat for 20 minutes.",
              "Don't open during cooking.",
              "Rest 5 minutes, then gently mix layers and serve with raita."
            ],
          },
        ],
      },
    ,
      {
        name: "Dahi Vada (Lentil Fritters in Yogurt)",
        tips: "Soak and grind urad dal to a fluffy batter. Fry on medium heat for fluffy vadas. Soak in warm water before adding to yogurt.",
        cookingMethods: ["Deep frying", "Soaking", "Assembling with chutneys"],
        storageInfo: "Best eaten fresh. Assembled: fridge for a few hours.",
        recipes: [
          {
            name: "Dahi Vada",
            servings: "15 pieces",
            prepTime: "4 hours (soaking)",
            cookTime: "30 min",
            ingredients: [
              "1 cup urad dal soaked 4 hours",
              "Oil for frying",
              "2 cups thick yogurt",
              "1 tsp cumin powder",
              "1 tsp red chili powder",
              "Tamarind chutney",
              "Green chutney",
              "Salt",
              "Fresh cilantro",
              "1 tsp chaat masala"
            ],
            steps: [
              "Wash and soak urad dal for 4 hours.",
              "Drain and grind to a smooth, fluffy batter using minimal water.",
              "The batter should be thick enough to hold its shape when dropped in oil.",
              "Add salt and whisk vigorously to incorporate air — this makes vadas fluffy.",
              "Heat oil for deep frying to 170 degrees Celsius or 340 degrees Fahrenheit.",
              "Wet your hands and take a small portion of batter.",
              "Shape into a round disc and make a small hole in the center.",
              "Gently slide into the hot oil.",
              "Fry 4-5 vadas at a time, turning occasionally, until golden brown on all sides.",
              "Drain on paper towels.",
              "Soak the fried vadas in warm water for 20 minutes to soften them.",
              "Gently squeeze out the water from each vada.",
              "Whisk the yogurt with salt and a splash of water until smooth.",
              "Place the squeezed vadas in a dish and pour yogurt over them.",
              "Drizzle tamarind chutney and green chutney on top.",
              "Sprinkle cumin powder, red chili powder, and chaat masala.",
              "Garnish with fresh cilantro.",
              "Refrigerate for 30 minutes before serving for best taste."
            ],
          },
        ]
      },
    ,
      {
        name: "Keema (Spiced Ground Meat)",
        tips: "Use mutton or lamb keema for traditional taste. Cook masala well before adding meat. Dry keema has more concentrated flavor.",
        cookingMethods: ["Pan cooking", "Pressure cooking"],
        storageInfo: "Fridge 3-4 days. Freezes well for months.",
        recipes: [
          {
            name: "Mutton Keema",
            servings: "4",
            prepTime: "10 min",
            cookTime: "30 min",
            ingredients: [
              "500g ground mutton or lamb",
              "2 onions finely chopped",
              "2 tomatoes chopped",
              "1 tbsp ginger-garlic paste",
              "1 tsp cumin seeds",
              "2 tsp coriander powder",
              "1 tsp turmeric",
              "1 tsp red chili powder",
              "1 tsp garam masala",
              "1/2 cup green peas",
              "3 tbsp oil",
              "Fresh cilantro",
              "Salt"
            ],
            steps: [
              "Heat oil in a heavy pan over medium heat.",
              "Add cumin seeds and let them splutter.",
              "Add finely chopped onions and cook until deep golden brown, about 8 minutes.",
              "Add ginger-garlic paste and cook for 2 minutes.",
              "Add chopped tomatoes and cook until soft and oil separates.",
              "Add coriander powder, turmeric, red chili powder, and salt.",
              "Cook the masala for 2 minutes until fragrant.",
              "Add the ground meat and break it up with a spoon.",
              "Cook on high heat, stirring to break all lumps, for 5 minutes.",
              "Reduce heat to low, cover, and cook for 15 minutes.",
              "The meat will release water and then absorb it back.",
              "Add green peas and cook for 5 more minutes.",
              "Sprinkle garam masala and adjust salt.",
              "Garnish with fresh cilantro.",
              "Serve with hot rotis, parathas, or pav."
            ],
          },
        ],
      },
    ,
      {
        name: "Fish Curry (Goan Style)",
        tips: "Use firm fish that doesn't break apart. Add fish at the end and simmer gently. Kokum or tamarind gives the signature sour taste.",
        cookingMethods: ["Simmering in coconut curry"],
        storageInfo: "Best eaten same day. Fridge 1-2 days.",
        recipes: [
          {
            name: "Goan Fish Curry",
            servings: "4",
            prepTime: "15 min",
            cookTime: "20 min",
            ingredients: [
              "500g firm white fish (pomfret, kingfish) cut into pieces",
              "1 cup coconut milk",
              "1/2 cup grated coconut",
              "4 dried red chilies",
              "1 tsp turmeric",
              "1 tsp coriander seeds",
              "4 cloves garlic",
              "1 inch ginger",
              "1 onion sliced",
              "2 kokum pieces or 1 tbsp tamarind paste",
              "1 tbsp oil",
              "Salt",
              "Fresh cilantro"
            ],
            steps: [
              "Grind together grated coconut, dried red chilies, coriander seeds, turmeric, garlic, and ginger with a little water to make a smooth paste.",
              "Heat oil in a clay pot or heavy pan over medium heat.",
              "Add sliced onion and cook until softened.",
              "Add the ground coconut paste and cook for 5 minutes, stirring.",
              "Pour in coconut milk and one cup of water.",
              "Add kokum or tamarind paste and salt.",
              "Bring to a gentle simmer — don't boil vigorously.",
              "Gently add the fish pieces to the curry.",
              "Simmer on low heat for 8 to 10 minutes without stirring — gently shake the pot instead.",
              "The fish is done when it flakes easily with a fork.",
              "Taste and adjust salt and sourness.",
              "Garnish with fresh cilantro.",
              "Serve with steamed rice."
            ],
          },
        ],
      },
    ],
  }
];
