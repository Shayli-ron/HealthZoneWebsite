import React, { useState } from "react";
import axios , { AxiosError }from "axios"
import ToBackPrevPage from "../components/ToBackPrevPage";

interface NewUser{
  firstName:string;
  lastName:string;
  email:string;
  address:string;
  addressNumber:number;
  birthDay:string;
  gender:"M"|"W"|"unknown";
  password:string
}


export default function RegisterUserPage () {

  const [form,setForm] = useState<NewUser>({
    firstName:"",
  lastName:"",
  email:"",
  address:"",
  addressNumber:0,
  birthDay:"",
  gender:"unknown",
  password:""
  })

  const [textSubmit,setTextSubmit]=useState("צור משתמש")
  async function handleSubmit(e: React.FormEvent){
     e.preventDefault();//prevent reload
    setTextSubmit("Sending...")

    try{
      const {data:newUser} = await axios.post("http://localhost:5000/api/users",form)
      console.log("Added New User",newUser)

      const { data: allUsers } = await axios.get("http://localhost:5000/api/users");
    console.table(allUsers);

    setTextSubmit("User Created!");
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      address: "",
      addressNumber: 0,
      birthDay: "",
      gender: "unknown",
      password: ""
    });
    }catch (err: unknown) {
  const error = err as AxiosError;
  console.error(error.response?.data || error.message);
}
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>){
    const {name,value}=e.target;
    setForm((prev)=>({...prev,
      [name]:
      name==="addressNumber" 
      ?Number(value): value,
    }
  ));
  }


  return (
    <div className="w-screen min-h-screen bg-linear-to-b from-green-300 via-yellow-100 to-white flex flex-col items-center justify-center p-4">
  {/* Top-right house icon */}
  <div className="absolute top-4 right-4 flex flex-row-reverse items-center gap-2">
      <ToBackPrevPage toNavigation="/"/>
  </div>

  {/* Form container */}
  <div className="w-full max-w-3xl bg-green-900 rounded-4xl p-6 sm:p-8">
    <h1 className="text-3xl sm:text-5xl font-bold text-white text-center mb-6">
      (; כמה פרטים ונתחיל
    </h1>

    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-right">
      {/* Name fields */}
      <div className="flex flex-col sm:flex-row-reverse gap-4 sm:gap-6">
        <div className="flex-1 flex flex-col gap-2">
          <label htmlFor="firstName" className="text-amber-100 text-lg sm:text-2xl">
            : שם
          </label>
          <input
            id="firstName"
            type="text"
            name="firstName"
            placeholder="..הקלד שם פרטי"
            value={form.firstName}
            onChange={handleChange}
            required
            className="w-full text-amber-800 bg-amber-100 placeholder-gray-400 border border-amber-200 focus:ring-amber-500 rounded-md px-2 py-1 text-right"
          />
        </div>

        <div className="flex-1 flex flex-col gap-2">
          <label htmlFor="lastName" className="text-amber-100 text-lg sm:text-2xl">
            : שם משפחה
          </label>
          <input
            id="lastName"
            type="text"
            name="lastName"
            placeholder="..הקלד שם משפחה"
            value={form.lastName}
            onChange={handleChange}
            required
            className="w-full text-amber-800 bg-amber-100 placeholder-gray-400 border border-amber-200 focus:ring-amber-500 rounded-md px-2 py-1 text-right"
          />
        </div>
      </div>

      {/* Email */}
      <div className="flex flex-col sm:flex-row-reverse gap-4 sm:gap-6">
        <div className="flex-1 flex flex-col gap-2">
          <label htmlFor="email" className="text-amber-100 text-lg sm:text-2xl">
            : אימייל
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="..הקלד אימייל"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full text-amber-800 bg-amber-100 placeholder-gray-400 border border-amber-200 focus:ring-amber-500 rounded-md px-2 py-1 text-right"
          />
        </div>
      </div>

      {/* Address */}
      <div className="flex flex-col sm:flex-row-reverse gap-4 sm:gap-6">
        <div className="flex-1 flex flex-col gap-2">
          <label htmlFor="address" className="text-amber-100 text-lg sm:text-2xl">
            : כתובת
          </label>
          <input
            id="address"
            type="text"
            name="address"
            placeholder="..הקלד עיר ורחוב"
            value={form.address}
            onChange={handleChange}
            required
            className="w-full text-amber-800 bg-amber-100 placeholder-gray-400 border border-amber-200 focus:ring-amber-500 rounded-md px-2 py-1 text-right"
          />
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <label htmlFor="addressNumber" className="text-amber-100 text-lg sm:text-2xl">
            : מספר בית
          </label>
          <input
            id="addressNumber"
            type="number"
            name="addressNumber"
            placeholder="..הקלד מספר"
            value={form.addressNumber}
            onChange={handleChange}
            required
            className="w-full text-amber-800 bg-amber-100 placeholder-gray-400 border border-amber-200 focus:ring-amber-500 rounded-md px-2 py-1 text-right"
          />
        </div>
      </div>

      {/* Birth date */}
      <div className="flex flex-col sm:flex-row-reverse gap-4 sm:gap-6">
        <div className="flex-1 flex flex-col gap-2">
          <label htmlFor="birthDay" className="text-amber-100 text-lg sm:text-2xl">
            : תאריך לידה
          </label>
          <input
            id="birthDay"
            type="date"
            name="birthDay"
            value={form.birthDay.toString().split("T")[0]}
            onChange={handleChange}
            required
            className="w-full text-amber-800 bg-amber-100 placeholder-gray-400 border border-amber-200 focus:ring-amber-500 rounded-md px-2 py-1 text-right"
          />
        </div>
      </div>

      {/* Gender */}
      <div className="flex flex-col sm:flex-row-reverse gap-4 sm:gap-6 items-center">
        <span className="text-amber-100 text-lg sm:text-2xl">: אני</span>
        <label className="flex items-center gap-2 text-amber-100 text-lg sm:text-2xl">
          <input
            type="radio"
            name="gender"
            value="M"
            checked={form.gender === "M"}
            onChange={handleChange}
            className="accent-amber-500 scale-125"
          />
          זכר
        </label>
        <label className="flex items-center gap-2 text-amber-100 text-lg sm:text-2xl">
          <input
            type="radio"
            name="gender"
            value="W"
            checked={form.gender === "W"}
            onChange={handleChange}
            className="accent-amber-500 scale-125"
          />
          נקבה
        </label>
        <label className="flex items-center gap-2 text-amber-100 text-lg sm:text-2xl">
          <input
            type="radio"
            name="gender"
            value="unknown"
            checked={form.gender === "unknown"}
            onChange={handleChange}
            className="accent-amber-500 scale-125"
          />
          אחר
        </label>
      </div>

      {/* Password */}
      <div className="flex flex-col sm:flex-row-reverse gap-4 sm:gap-6">
        <div className="flex-1 flex flex-col gap-2">
          <label htmlFor="password" className="text-amber-100 text-lg sm:text-2xl">
            : סיסמה
          </label>
          <input
            id="password"
            type="text"
            name="password"
            placeholder="..הקלד סיסמה עם 8 תווים לפחות"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full text-amber-800 bg-amber-100 placeholder-gray-400 border border-amber-200 focus:ring-amber-500 rounded-md px-2 py-1 text-right"
          />
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full sm:w-1/2 py-3 bg-amber-500 text-amber-100 hover:opacity-75 hover:scale-110 transition-transform duration-300 rounded-md mx-auto mt-6"
      >
        {textSubmit}
      </button>
    </form>
  </div>
</div>

  );
}
