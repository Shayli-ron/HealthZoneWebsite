import { useNavigate } from "react-router-dom";

interface WelcomeButtonOptionProps{
    text: string;
    toNavigation:string;
}

const WelcomeButtonOption:React.FC<WelcomeButtonOptionProps>  = ({text,toNavigation})=> {
  const navigate = useNavigate();
  
    const handleClick = () => {
    navigate(toNavigation)
  };

  return (
    <button className="bg-black h-[30%] w-[80%] text-white text-3xl rounded-3xl hover:opacity-70 hover:scale-110 transition-transform duration-300" 
    type="button" 
    onClick={handleClick}>
      {text}
    </button>
  );
};

export default WelcomeButtonOption;