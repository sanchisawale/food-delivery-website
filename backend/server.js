import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

import  connectDB  from "./config/db.js"
import foodRouter from "./routes/foodRoute.js";




//app congig
dotenv.config();
const app = express()
const port = 4000

//middleware
app.use(express.json())
app.use(cors())

//db connection
connectDB();
//api endpoints
app.use("/api/food",foodRouter)

app.get("/",(req,res)=>{
    res.send("API Working")
})

app.listen(port,()=>{
    console.log(`Server Started on http://localhost:${port}`)
})

//mongodb+srv://greatstack:152106@cluster0.c6dkftm.mongodb.net/food-del?appName=Cluster0
//mongodb+srv://greatstack:152106@cluster0.c6dkftm.mongodb.net/?appName=Cluster0