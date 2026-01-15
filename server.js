import express from 'express';
import connectdb from './config/db.js';
import dotenv from 'dotenv';
dotenv.config();

const app=express();
app.use('/',(req,res)=>{
    res.status(200).json("Connected Successfully")
})
 connectdb();
 
app.listen(3000,()=>{
    console.log("listening to port 3000");
})