import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ToBackPrevPage from "../components/ToBackPrevPage";
import { useUser } from "../context/UserContext";

interface LoginUser{
    email:string,
    password:string
}

export default function LoginPage() {
  const { setUser } = useUser();

    const navigate = useNavigate();

    const [textAbove,setTextAbove]=useState("הכנס פרטים")
    const [textButton,setTextButton]=useState("היכנס")
    const[loginForm,setLoginForm]=useState<LoginUser>({
        email:"",
        password:""
    })

    function handleOnChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>){
        const {name,value} = e.target
        setLoginForm((prev)=>({...prev,[name]:value}))
    }

    async function handleSubmit(e: React.FormEvent){

        e.preventDefault()
        setTextButton("Checking...");


        //CHECK EXIST USER
        //try{
        const {data}= await axios.post("http://localhost:5000/api/login",{
        email:loginForm.email,
        password:loginForm.password
        })

        if(data.success){
            console.log("User successfuly loged in",data.user)
            setUser(data.user)
            navigate("/mainPage")
        }else {
  setTextAbove("לפחות אחד מהפרטים לא נכון, נסה שנית");
  setTextButton("שגיאה");
  setTimeout(() => {
    setTextAbove("הכנס פרטים");
    setTextButton("היכנס");
  }, 5000);
}
    //*}catch (error) {
     // console.error("Error logging in:", error);
      //alert("Server error, please try again");
     // setTextButton("היכנס");
  //  }
    }
    const navigateRegistPage = useNavigate()
    const handleClickRegistration=() =>{
        navigateRegistPage("/registerUser")
    }

    return (
    <div className="w-screen h-screen bg-linear-to-b from-green-300 via-yellow-100 to-white flex flex-col items-center justify-center">
<div className="absolute top-4 right-4 flex flex-row items-center gap-2">
 <button className="bg-black px-4 py-2 text-white text-3xl rounded-3xl hover:opacity-70 hover:scale-110 transition-transform duration-300" 
 type="button" 
 onClick={handleClickRegistration}>
הרשמה
    </button>
      <ToBackPrevPage  toNavigation="/"/>
      </div>
      <div className="w-[40%] h-[40%] bg-green-900 rounded-4xl">
      <h1 className="mt-4 pt-3 text-5xl  font-bold text-white text-center">
    {textAbove}
      </h1>
      <div className=" items-center gap-1">
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 justify-between p-6  gap-4 text-right">
  <div className="flex flex-row-reverse gap-2">
   
      <label htmlFor="email" className="text-amber-100 m-2 text-2xl text-right">
       : אימייל
    </label>
    <input
      id="email"
      type="email"
      name="email"
      placeholder="הכנס אימייל"
      value={loginForm.email}
      onChange={handleOnChange}
      required
      className="flex-1 text-amber-800 bg-amber-100 placeholder-gray-400 border border-amber-200 focus:ring-amber-500 rounded-md px-2 py-1 text-right ml-4 mt-3 h-[70%] "
    />
  </div>
  <div className="flex flex-row-reverse gap-2">
    <label htmlFor="password" className="text-amber-100 m-2 text-2xl text-right">
      : סיסמה
    </label>
    <input
      id="password"
      type="text"
      name="password"
      placeholder="הכנס סיסמה"
      value={loginForm.password}
      onChange={handleOnChange}
      required
      className="flex-1 text-amber-800 bg-amber-100 placeholder-gray-400 border border-amber-200 focus:ring-amber-500 rounded-md px-2 py-1 text-right ml-4 mt-3 h-[70%] "
    /></div>
   
 

  <button
    type="submit"
    className=" w-[60%] py-3 bg-amber-500 text-amber-100 hover:opacity-75 hover:scale-110 transition-transform duration-300  rounded-md mx-auto mt-4"
  >
    {textButton}
  </button>
</form>

      </div>
</div>
    </div>
  );
}



