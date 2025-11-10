import { useEffect, useState } from "react";
import ToBackPrevPage from "../components/ToBackPrevPage";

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

export default function RecipePage() {
  const [searchTyping, setSearchTyping] = useState("");
  const [data, setData] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const closeModal = () => setSelectedRecipe(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/recipePage?q=${searchTyping}`)
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error("Error fetching recipes:", err));
  }, [searchTyping]);

  return (
    <div className="w-screen min-h-screen bg-linear-to-b from-green-300 via-yellow-100 to-white flex flex-col items-center justify-start pt-24 pb-12">
      <div className="opacity-95 fixed top-0 left-0 w-full h-20 bg-black font-bold text-amber-50 text-4xl flex items-center justify-center z-10">
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
          <ToBackPrevPage toNavigation="/mainPage" />
        </div>
        <h1>Recipe & Cook</h1>
      </div>

      {/*search recipe */}
      <input
        type="text"
        placeholder="Search recipe..."
        value={searchTyping}
        onChange={(e) => setSearchTyping(e.target.value)}
        className="mt-8 p-2 bg-amber-100 opacity-75 text-amber-950 border rounded-lg w-1/2 text-lg shadow"
      />

      {/*recipeList */}
      <div className="mt-10 grid grid-cols-1 gap-8 justify-items-center w-full max-w-4xl">
        {data.map((recipe, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedRecipe(recipe)}
            className="flex items-center justify-between cursor-pointer bg-white p-5 rounded-xl shadow hover:shadow-lg transition duration-200 border border-gray-200 w-[90%] max-w-2xl"
          >
            <img
              src={recipe.imageUrl}
              alt={recipe.title}
              className="w-24 h-24 rounded-full border-4 border-black object-cover"
            />
            <h2 className="text-2xl font-semibold text-gray-800">{recipe.title}</h2>
          </div>
        ))}
      </div>

      {/* IF RECIPE SELLECTED */}
      {selectedRecipe && (
        <div
  className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-md relative overflow-y-auto max-h-[85vh]"
            onClick={(e) => e.stopPropagation()} //Prevents closing when clicking the recipe
          >
            <h2 className="text-2xl font-bold mb-3 text-green-900 text-center">
              {selectedRecipe.title}
            </h2>
            <img
              src={selectedRecipe.imageUrl}
              alt={selectedRecipe.title}
              className="w-40 h-40 mx-auto rounded-full border-4 border-black object-cover mb-4"
            />

            <h3 className="text-lg font-semibold mb-2">Ingredients:</h3>
            <ul className="list-disc pl-5 mb-4">
              {selectedRecipe.ingredients.map((ing: string, i: number) => (
                <li key={i} className="text-gray-700">{ing}</li>
              ))}
            </ul>

            <h3 className="text-lg font-semibold mb-2">Instructions:</h3>
            <ol className="list-decimal pl-5 text-gray-700">
              {selectedRecipe.instructions.map((step: string, i: number) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
