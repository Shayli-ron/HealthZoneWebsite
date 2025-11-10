
export interface Recipe {
  id: number;
  title: string;
  imageUrl: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  caloriesPerServing: number;
  tags: string[];
}

export const recipesData: Recipe[] = [
  {
    id: 1,
    title: "Grilled Lemon Garlic Salmon",
imageUrl: "http://localhost:5000/recipePics/Salmon.png",
    ingredients: [
      "Salmon fillet",
      "Lemon juice",
      "Garlic cloves",
      "Olive oil",
      "Fresh parsley",
      "Salt & pepper"
    ],
    instructions: [
      "Preheat grill to medium-high heat.",
      "Brush salmon with olive oil, lemon juice, garlic, salt & pepper.",
      "Grill salmon 4-5 minutes per side until cooked through.",
      "Garnish with fresh parsley and serve."
    ],
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    servings: 2,
    caloriesPerServing: 400,
    tags: ["salmon","grill","high-protein","healthy"]
  },
  {
    id: 2,
    title: "Quinoa Veggie Bowl",
imageUrl: "http://localhost:5000/recipePics/QuinoaVeggieBowl.png",
    ingredients: [
      "Cooked quinoa",
      "Cherry tomatoes",
      "Cucumber",
      "Avocado",
      "Spinach leaves",
      "Olive oil",
      "Lemon juice",
      "Salt & pepper"
    ],
    instructions: [
      "In a bowl combine quinoa, cherry tomatoes, cucumber, avocado and spinach.",
      "Drizzle olive oil and lemon juice, season with salt & pepper.",
      "Toss gently and serve immediately."
    ],
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 1,
    caloriesPerServing: 450,
    tags: ["vegan","gluten-free","bowl","easy"]
  },
  {
    id: 3,
    title: "Chicken & Sweet Potato Bake",
imageUrl: "http://localhost:5000/recipePics/ChickenSweetPotatoBake.png",
    ingredients: [
      "Chicken breast",
      "Sweet potato",
      "Broccoli florets",
      "Olive oil",
      "Paprika",
      "Garlic powder",
      "Salt & pepper"
    ],
    instructions: [
      "Preheat oven to 200°C (400°F).",
      "Cut sweet potato into cubes and toss with olive oil, paprika, garlic powder, salt & pepper.",
      "Place chicken breast and broccoli on baking tray, add sweet potato cubes.",
      "Bake for 25-30 minutes until chicken is cooked and vegetables are tender."
    ],
    prepTimeMinutes: 10,
    cookTimeMinutes: 30,
    servings: 2,
    caloriesPerServing: 550,
    tags: ["meal-prep","balanced","chicken"]
  },
  {
    id: 4,
    title: "Overnight Oats with Berries",
imageUrl: "http://localhost:5000/recipePics/OvernightOatswithBerries.png",
    ingredients: [
      "Rolled oats",
      "Almond milk",
      "Greek yogurt",
      "Mixed berries",
      "Honey or maple syrup",
      "Chia seeds"
    ],
    instructions: [
      "In a jar combine oats, almond milk, Greek yogurt, chia seeds and honey.",
      "Stir well, cover and refrigerate overnight.",
      "In the morning top with mixed berries and serve cold."
    ],
    prepTimeMinutes: 5,
    cookTimeMinutes: 0,
    servings: 1,
    caloriesPerServing: 320,
    tags: ["breakfast","easy","vegetarian"]
  },
  {
    id: 5,
    title: "Spaghetti Squash with Tomato Basil Sauce",
imageUrl: "http://localhost:5000/recipePics/SpaghettiSquashwithTomatoBasilSauce.png",
    ingredients: [
      "Spaghetti squash",
      "Tomato sauce",
      "Fresh basil",
      "Garlic cloves",
      "Parmesan cheese (optional)",
      "Olive oil",
      "Salt & pepper"
    ],
    instructions: [
      "Preheat oven to 190°C (375°F).",
      "Cut spaghetti squash in half, remove seeds and drizzle with olive oil, salt & pepper.",
      "Place cut side down on baking sheet and bake for 30 minutes.",
      "Scoop out strands and mix with warmed tomato sauce, garlic and basil.",
      "Top with Parmesan if desired."
    ],
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 2,
    caloriesPerServing: 380,
    tags: ["low-carb","vegetarian","healthy"]
  }
];
