
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from './pages/Welcome'
import RegisterUserPage from './pages/RegisterUserPage'
import LoginPage from './pages/LoginPage';
import MainPage from './pages/MainPage';
import { UserProvider } from "./context/UserContext";
import MarketProducts from './pages/MarketProducts';
import Lessons from './pages/Lessons';
import CaloriesPage from './pages/CaloriesPage';
import RecipePage from './pages/RecipePage';
function App() {

  return (
        <UserProvider>

    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Welcome/>}/>
      <Route path="/registerUser" element={<RegisterUserPage/>}/>
      <Route path="/loginUser" element={<LoginPage/>}/>
      <Route path="/mainPage" element={<MainPage/>}/>
      <Route path="/marketProductsPage" element={<MarketProducts/>}/>
      <Route path="/lessons" element={<Lessons />}/>
      <Route path="/calcCalories" element={<CaloriesPage/>}/>
      <Route path="/recipePage" element={<RecipePage/>}/>



    </Routes>
    </BrowserRouter>
    </UserProvider>

  )
}

export default App
