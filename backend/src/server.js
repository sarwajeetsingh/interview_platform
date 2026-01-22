import express from "express";
import dotenv from "dotenv";
import {ENV} from "./lib/env.js"


const app=express();

console.log(ENV.PORT);
console.log(ENV.DB_url);

app.get("/",(req,res)=>{
    res.status(200).json({msg:"sucess from api"})
})

app.listen(3000,()=>console.log("Server is running on port 3000"));