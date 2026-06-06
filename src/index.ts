import dotenv from "dotenv"
dotenv.config()
import express from "express";
import router from "./router/router";
import {AppDataSource} from "./DbConfig/dbconfig";
const app= express()

app.use(express.json())
console.log("okk..pp")
app.use("/api",router)
const Port = process.env.PORT || 4000;

AppDataSource.initialize()
 .then(()=>{
    console.log("Database connected successfully!")
 })
 .catch((error: any)=>{
    console.log("Error connecting to the database:",error)
 })
app.listen(Port,()=>{
    console.log(`Server is running on ${Port}`)
})