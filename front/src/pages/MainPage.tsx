import bgMainPic from "../assets/bgMainPic.png";
import MainOptionCard from "../components/MainOptionCard";
import cartPic from "../assets/cartPic.png";
import calories from "../assets/calories.png";
import calendarPic from "../assets/calendarPic.png";
import cookingPic from "../assets/cookingPic.png";
import { useUser } from "../context/UserContext";

export default function MainPage() {
  const { user } = useUser();

  return (
    <div
      className="w-screen h-screen flex flex-col items-center justify-start bg-cover bg-center overflow-auto"
      style={{ backgroundImage: `url(${bgMainPic})` }}
    >
  <h1 className="opacity-95 absolute top-0 mb-20 left-0 w-full h-20 bg-black font-bold text-amber-50 text-4xl text-center flex items-center justify-center">
        🌿 ברוכה השבה {user?.firstName}
      </h1>
      <div
        className="grid gap-10 p-6 mt-80
             grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
             place-items-center w-full max-w-7xl"
      >
        <MainOptionCard text="קניית מוצרים" toNavigation="/marketProductsPage" picture={cartPic} />
        <MainOptionCard text="שיעורי השבוע" toNavigation="/lessons" picture={calendarPic} />
        <MainOptionCard text="חישוב קלוריות" toNavigation="/calcCalories" picture={calories} />
        <MainOptionCard text="מתכונים" toNavigation="/recipePage" picture={cookingPic} />
      </div>
    </div>
  );
}
