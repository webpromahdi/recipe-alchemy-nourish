export const foodPreferences = [
  { id: "vegetarian", label: "Vegetarian", icon: "🥗" },
  { id: "vegan", label: "Vegan", icon: "🌱" },
  { id: "keto", label: "Keto", icon: "🥑" },
  { id: "paleo", label: "Paleo", icon: "🍖" },
  { id: "mediterranean", label: "Mediterranean", icon: "🫒" },
  { id: "low-carb", label: "Low Carb", icon: "🥦" },
  { id: "high-protein", label: "High Protein", icon: "💪" },
  { id: "gluten-free", label: "Gluten Free", icon: "🌾" },
];

export const allergies = [
  { id: "nuts", label: "Nuts" },
  { id: "dairy", label: "Dairy" },
  { id: "eggs", label: "Eggs" },
  { id: "soy", label: "Soy" },
  { id: "shellfish", label: "Shellfish" },
  { id: "wheat", label: "Wheat" },
  { id: "fish", label: "Fish" },
  { id: "sesame", label: "Sesame" },
];

export const deficiencies = [
  { id: "iron", label: "Iron Deficiency" },
  { id: "vitamin-d", label: "Vitamin D" },
  { id: "vitamin-b12", label: "Vitamin B12" },
  { id: "calcium", label: "Calcium" },
  { id: "omega-3", label: "Omega-3" },
  { id: "zinc", label: "Zinc" },
  { id: "magnesium", label: "Magnesium" },
  { id: "folate", label: "Folate" },
];

export const cuisineTypes = [
  { id: "italian", label: "Italian", image: "🇮🇹" },
  { id: "mexican", label: "Mexican", image: "🇲🇽" },
  { id: "indian", label: "Indian", image: "🇮🇳" },
  { id: "chinese", label: "Chinese", image: "🇨🇳" },
  { id: "japanese", label: "Japanese", image: "🇯🇵" },
  { id: "thai", label: "Thai", image: "🇹🇭" },
  { id: "greek", label: "Greek", image: "🇬🇷" },
  { id: "french", label: "French", image: "🇫🇷" },
];

export const mockRecipe = {
  id: "1",
  title: "Mediterranean Quinoa Bowl",
  subtitle: "with Roasted Vegetables & Tahini Dressing",
  description: "A nutrient-packed bowl featuring protein-rich quinoa, colorful roasted vegetables, and a creamy tahini dressing. Perfect for meal prep and loaded with Mediterranean flavors.",
  prepTime: "15 min",
  cookTime: "25 min",
  servings: 4,
  calories: 420,
  difficulty: "Easy",
  tags: ["High Protein", "Vegetarian", "Mediterranean"],
  nutrition: {
    protein: "18g",
    carbs: "45g",
    fat: "22g",
    fiber: "8g",
  },
  ingredients: [
    { amount: "1 cup", item: "Quinoa, rinsed" },
    { amount: "2 cups", item: "Vegetable broth" },
    { amount: "1 large", item: "Zucchini, diced" },
    { amount: "1 large", item: "Bell pepper, diced" },
    { amount: "1 can", item: "Chickpeas, drained" },
    { amount: "1 cup", item: "Cherry tomatoes, halved" },
    { amount: "1/2 cup", item: "Kalamata olives" },
    { amount: "1/4 cup", item: "Fresh parsley, chopped" },
    { amount: "1/4 cup", item: "Feta cheese, crumbled" },
    { amount: "2 tbsp", item: "Extra virgin olive oil" },
    { amount: "Salt & pepper", item: "To taste" },
  ],
  dressingIngredients: [
    { amount: "3 tbsp", item: "Tahini" },
    { amount: "2 tbsp", item: "Lemon juice" },
    { amount: "1 clove", item: "Garlic, minced" },
    { amount: "2 tbsp", item: "Water" },
    { amount: "Pinch", item: "Salt" },
  ],
  shoppingList: [
    { category: "Grains", items: ["Quinoa"] },
    { category: "Produce", items: ["Zucchini", "Bell pepper", "Cherry tomatoes", "Lemon", "Garlic", "Fresh parsley"] },
    { category: "Canned Goods", items: ["Chickpeas", "Kalamata olives"] },
    { category: "Dairy", items: ["Feta cheese"] },
    { category: "Pantry", items: ["Tahini", "Olive oil", "Vegetable broth"] },
  ],
  steps: [
    {
      number: 1,
      title: "Cook the Quinoa",
      description: "Combine quinoa and vegetable broth in a medium saucepan. Bring to a boil, then reduce heat to low, cover, and simmer for 15 minutes until liquid is absorbed. Fluff with a fork and set aside.",
      tip: "For extra flavor, toast the quinoa in a dry pan for 2-3 minutes before adding broth.",
    },
    {
      number: 2,
      title: "Roast the Vegetables",
      description: "Preheat oven to 425°F (220°C). Toss zucchini, bell pepper, and chickpeas with olive oil, salt, and pepper. Spread on a baking sheet and roast for 20-25 minutes until golden and tender.",
      tip: "Don't overcrowd the pan – use two sheets if needed for better caramelization.",
    },
    {
      number: 3,
      title: "Prepare the Tahini Dressing",
      description: "In a small bowl, whisk together tahini, lemon juice, minced garlic, water, and salt until smooth. Add more water if needed to reach desired consistency.",
      tip: "The dressing will thicken as it sits. Add a splash of water when serving if needed.",
    },
    {
      number: 4,
      title: "Assemble the Bowls",
      description: "Divide quinoa among 4 bowls. Top with roasted vegetables, cherry tomatoes, olives, and fresh parsley. Drizzle generously with tahini dressing.",
      tip: "Arrange ingredients in sections for a beautiful presentation.",
    },
    {
      number: 5,
      title: "Garnish & Serve",
      description: "Sprinkle crumbled feta cheese over each bowl. Add a final drizzle of olive oil and a crack of black pepper. Serve immediately or store for meal prep.",
      tip: "Store dressing separately if meal prepping to keep ingredients fresh.",
    },
  ],
  youtubeId: "dQw4w9WgXcQ",
};

export const features = [
  {
    icon: "🎯",
    title: "Personalized Recipes",
    description: "Get recipes tailored to your dietary preferences, allergies, and nutritional needs.",
  },
  {
    icon: "📝",
    title: "Smart Shopping Lists",
    description: "Auto-generated shopping lists organized by category to make grocery runs a breeze.",
  },
  {
    icon: "🎬",
    title: "Video Tutorials",
    description: "Follow along with embedded video tutorials to master every recipe step by step.",
  },
  {
    icon: "💪",
    title: "Nutrition Tracking",
    description: "Full nutritional breakdown for every recipe to help you meet your health goals.",
  },
];
