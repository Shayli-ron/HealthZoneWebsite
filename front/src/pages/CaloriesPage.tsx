import { useState, useEffect } from "react";
import ToBackPrevPage from "../components/ToBackPrevPage";

interface Ingredient {
  name: string;
  caloriesPerGram: number;
}

export default function CaloriesPage() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Ingredient[]>([]);
  const [selected, setSelected] = useState<Ingredient | null>(null);
  const [grams, setGrams] = useState<number>(0);
  const [calories, setCalories] = useState<number>(0);


//searching data from server with typing from user
  useEffect(() => {
    if (query.length > 1) {
      fetch(`http://localhost:5000/api/calcCalories?q=${query}`)
        .then(res => res.json())
        .then(data => setSuggestions(data))
        .catch(err => console.error("Fetch error:", err));
    } else {
      setSuggestions([]);
    }
  }, [query]);

//calculate calories by gram
  useEffect(() => {
    if (selected && grams > 0) {
      setCalories(selected.caloriesPerGram * grams);
    }
  }, [selected, grams]);

  return (
    <div className="w-screen min-h-screen bg-linear-to-b from-green-300 via-yellow-100 to-white flex flex-col items-center justify-center p-6">


<div className="opacity-95 absolute top-0 left-0 w-full h-20 bg-black font-bold text-amber-50 text-4xl flex items-center justify-center">
  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
    <ToBackPrevPage toNavigation="/mainPage" />
  </div>

</div>



      <h1 className="text-4xl md:text-5xl font-bold text-green-900 mb-10 text-center">
        Calculate Your Calories 🌿
      </h1>

      <div className="relative w-80 md:w-96">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Type ingredient name..."
          className="border border-green-700 rounded-3xl p-3 w-full text-lg text-center shadow-md focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
        />

        {suggestions.length > 0 && (
          <ul className="absolute z-10 border border-green-400 rounded-2xl w-full bg-white mt-1 shadow-lg max-h-60 overflow-y-auto">
            {suggestions.map((item, index) => (
              <li
                key={index}
                className="p-2 text-center hover:bg-green-100 cursor-pointer transition duration-200"
                onClick={() => {
                  setSelected(item);
                  setQuery(item.name);
                  setSuggestions([]);
                }}
              >
                {item.name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {selected && (
        <div className="mt-8 flex flex-col items-center bg-white bg-opacity-90 p-6 rounded-3xl shadow-xl w-96 border border-green-300">
          <h2 className="text-2xl font-semibold mb-4 text-green-800">
            {selected.name}
          </h2>

          <input
            type="number"
            min="0"
            value={grams}
            onChange={e => setGrams(Number(e.target.value))}
            placeholder="Enter grams"
            className="border border-green-700 rounded-3xl p-2 w-32 text-center text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <p className="mt-4 text-xl font-semibold text-green-900">
            {grams > 0 && `Total Calories: ${calories.toFixed(2)} kcal`}
          </p>
        </div>
      )}

     
    </div>
  );
}
