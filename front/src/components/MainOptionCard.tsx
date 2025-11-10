import { useNavigate } from "react-router-dom";

interface MainOptionProps {
  text: string;
  toNavigation: string;
  picture: string;
}

const MainOptionCard: React.FC<MainOptionProps> = ({ text, toNavigation, picture }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(toNavigation);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="bg-black flex flex-col items-center justify-center gap-10
                 h-[260px] w-[280px] text-white text-2xl rounded-3xl 
                  opacity-90 hover:scale-110 transition-transform duration-300"
    >
      <span>{text}</span>
      <img src={picture} alt="icon" className="w-16 h-16 object-contain" />
    </button>
  );
};

export default MainOptionCard;
