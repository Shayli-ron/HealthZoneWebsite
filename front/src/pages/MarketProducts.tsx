import { useEffect, useState } from "react";
import axios from "axios";
import ToBackPrevPage from "../components/ToBackPrevPage";
import basket from '../assets/basket.png'
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  values: {
    protein: string;
    carbs: string;
    fats: string;
    calories: string;
  };
}

//  1: { product: {id: 1, name: "Whey Protein"}, count: 2 },
 // 3: { product: {id: 3, name: "Protein Bar"}, count: 1 }
interface Cart {
  [id: number]: {
    product: Product;
    count: number;
  };
}

export default function MarketProducts() {
  const [products, setProducts] = useState<Product[]>([]);

    const [userCart,setUserCart] = useState<Cart>({})

  // GET PRODUCT DATA FROM BACKEND
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error loading products: ", err));
  }, []);

   const addToCart = (product: Product) => {
    setUserCart((prevCart) => {
      const existing = prevCart[product.id];
      if (existing) {
        return {
          ...prevCart,
          [product.id]: { product, count: existing.count + 1 },
        };
      } else {//undefined
        return {
          ...prevCart,
          [product.id]: { product, count: 1 },
        };
      }
    });
  };

  const total = Object.values(userCart).reduce((sum,item)=>sum+item.count,0)

  return (
<div className="min-h-screen w-full bg-linear-to-b from-green-300 via-yellow-100 to-white flex flex-col items-center py-8 px-4 pt-24">
<div className="opacity-95 absolute top-0 left-0 w-full h-20 bg-black font-bold text-amber-50 text-4xl flex items-center justify-center">
  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
    <div className="relative flex items-center justify-center">
      <img
        src={basket}
        alt="basket icon"
        className="w-12 h-12 object-contain"
      />

      <div className="absolute -top-2 -right-2 w-7 h-7 bg-green-400 text-black rounded-full flex items-center justify-center text-lg font-bold border-2 border-white">
        {total}
      </div>
    </div>

    <ToBackPrevPage toNavigation="/mainPage" />
  </div>

  <h1>🛒 Protein Market</h1>
</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white w-full h-88 rounded-2xl shadow-md flex flex-col items-center justify-between text-center p-6 transform transition duration-300 hover:scale-105 hover:shadow-2xl hover:bg-green-50"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-40 h-40 object-contain rounded-lg mb-3"
            />

            <div className="flex flex-col items-center">
              <h2 className="text-lg font-semibold text-gray-800">
                {product.name}
              </h2>
              <p className="text-green-700 font-bold mt-1">
                ${product.price.toFixed(2)}
              </p>
              <p className="text-sm mt-2 text-gray-600">
                🥩 {product.values.protein} | 🍞 {product.values.carbs} | 🧈{" "}
                {product.values.fats} | 🔥 {product.values.calories}
              </p>
            </div>

            <button onClick={()=>addToCart(product)} className="mt-1 bg-green-400 hover:bg-green-500 text-white font-medium py-1 px-4 rounded-full transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
