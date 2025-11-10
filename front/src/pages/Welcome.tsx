import WelcomeButtonOption from "../components/WelcomeButtonOption";

export default function Welcome() {
  return (
    <div className="w-screen h-screen bg-linear-to-b from-green-300 via-yellow-100 to-white flex flex-col items-center justify-center">
      
      <h1 className="text-3xl md:text-5xl font-bold text-green-900 text-center">
        Welcome to HealthZone 🌿
      </h1>
 <div className=" flex w-[80%] h-[30%]">
        <div className="h-full w-full rounded flex items-center justify-center">
          <WelcomeButtonOption text="הרשמה" toNavigation="registerUser" />
        </div>
        <div className="h-full w-full rounded flex items-center justify-center">
          <WelcomeButtonOption text="! אני רשום" toNavigation="loginUser"  />
        </div>
</div>
    </div>
  );
}
