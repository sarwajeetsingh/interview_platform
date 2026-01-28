import express from "express";
import dotenv from "dotenv";
import {ENV} from "./lib/env.js"
import path from "path";


const app=express();

const __dirName=path.resolve();


app.get("/",(req,res)=>{
    res.status(200).json({msg:"sucess from api"})
})

// make ready for deployment::
if(ENV.Node_ENV==="production"){
    app.use(express.static(path.join(__dirName,"../frontend/vite-project/dist")))
}


app.listen(3000,()=>console.log("Server is running on port 3000"));