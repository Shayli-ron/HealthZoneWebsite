import { useNavigate } from 'react-router-dom';
import houseIcon from '../assets/houseIcon.png';

interface BackPrevPageProps {
  toNavigation: string;
}

const BackPrevPage: React.FC<BackPrevPageProps> = ({ toNavigation }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    console.log("Back to previous page");
    navigate(toNavigation);
  };

  return (
    <div
      className="w-12 h-12 cursor-pointer transform transition-transform duration-300 hover:scale-110 hover:rotate-6"
      onClick={handleClick}
    >
      <img
        src={houseIcon}
        alt="חזרה לדף הראשי"
        className="w-full h-full object-contain"
      />
    </div>
  );
};

export default BackPrevPage;
