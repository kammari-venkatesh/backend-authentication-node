const express = require("express")
const dotenv = require("dotenv")
const app = express()
const mongoose = require("mongoose")
const cookieParser = require("cookie-parser");
dotenv.config()
const {PORT , DB_USERNAME , DB_PASSWORD} =process.env



app.use(cookieParser());
app.get("/",function(req,res){
    res.cookie("prevpage","home",{maxAge:100000000,
        httpOnly : true
    })
    res.status(200).json({
        message : "Thank you for visiting"
    })
})
app.get("/products",function(req,res){
    console.log(req.cookies)
    let msgStr = ""
    if(req.cookies.prevpage){
        msgStr = `You have already visited the  ${req.cookies.prevpage}`;
    }
    res.status(200).json({
        message:`Thank you for accessing the product route ${msgStr}`
    })
})

app.get("/clearcookie",function(req,res){
    res.clearCookie("prevpage",{path:"/"})
    res.status(200).json({
        message : " i have cleared you cookie"
    })
})



app.listen(PORT, ()=>{
    console.log(`server  started at port ${PORT}`)
})