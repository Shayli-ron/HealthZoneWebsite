import express from "express";
import cors from "cors";
import { getUsers, getUserById, addUser, deleteUser } from "./DATA/db.js";
import { proteinProductsData } from "./DATA/proteinProductsData.js";

import path from "path";
import { fileURLToPath } from "url";

import { getLessonById,getLessonss,deleteLesson,insertLessonsData } from "./DATA/createLessonsTables.js";

import {caloriesData} from './DATA/caloriesData.js'
import { recipesData } from "./DATA/recipesData.js";

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/recipePics", express.static(path.join(__dirname, "assetsImg/recipePics")));

/////////USERS/////////////////////////
//GET ALL
app.get("/api/users", (req, res) => {
  res.json(getUsers());
});
//GET 
app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = getUserById(id);
  if (user) res.json(user);
  else res.status(404).json({ error: "User not found" });
});
//POST
app.post("/api/users", (req, res) => {
  const newUser = req.body;
  try {
    const result = addUser(newUser);
    res.status(201).json({ id: result.lastInsertRowid, ...newUser });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});
//DELETE
app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  try {
    deleteUser(id);
    res.json({ message: "User deleted" });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});



//LOGIN SEARCH USER IN DB
app.post("/api/login",(req,res)=>{
    try{
    const {email,password} = req.body
    const users = getUsers()
    const user = users.find((u)=>u.email===email && u.password===password)

    if(user){
        res.json({success:true,user})
    }else{
        res.json({ success: false, message: "Invalid credentials" });

    }}catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
})



/////////////PRODUCTS DATA/////////////////////////////////////
app.get("/api/products",(req,res)=>{
  res.json(proteinProductsData)
})

//ALLOW ACCESS PRODUCT-IMAGES
app.use("/imageProducts", express.static(path.join(__dirname, "assetsImg")));


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});




//////LESSONS DATA///////////////////////
//GET ALL 
app.get("/api/lessons", (req, res) => {
  res.json(getLessonss());
});
//GET 
app.get("/api/lessons/:id", (req, res) => {
  const id = Number(req.params.id);
  const lesson = getLessonById(id);
  if (lesson) res.json(lesson);
  else res.status(404).json({ error: "lesson not found" });
});
//POST
app.post("/api/lessons", (req, res) => {
  const newLesson = req.body;
  try {
    const result = insertLessonsData(newLesson);
    res.status(201).json({ id: result.lastInsertRowid, ...newLesson });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});
//DELETE
app.delete("/api/lessons/:id", (req, res) => {
  const id = Number(req.params.id);
  try {
    deleteLesson(id);
    res.json({ message: "lesson deleted" });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/api/lessons", (req, res) => {
  const lessons = getLessonss();
  res.json(lessons);
});
//////////////////CALORIES DATA/////////////////////
//app.get("/api/calcCalories",(req,res)=>{
 // res.json(caloriesData)
//})

app.get("/api/calcCalories", (req, res) => {
  const query = (req.query.q as string)?.toLowerCase() || "";
  const results = caloriesData.filter(i =>
    i.name.toLowerCase().includes(query)
  );
  res.json(results.slice(0, 10)); // נגיד עד 10 תוצאות
});


///////RECIPE DATA///////////////////
//GET
app.get("/api/recipePage", (req, res) => {
  const query = (req.query.q as string)?.toLowerCase() || "";
  const results = recipesData.filter(i =>
    i.title.toLowerCase().includes(query)||
    i.ingredients.join(",").toLowerCase().includes(query)||
    i.tags.join(",").toLowerCase().includes(query)
  );
  res.json(results);
});
