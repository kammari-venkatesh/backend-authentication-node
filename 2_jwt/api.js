
const express =  require("express")
const app = express()
const cookieParser = require("cookie-parser")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
const promisify =require("util").promisify

const  promisifyjwtSignin = promisify(jwt.sign)
const promisifyjwtverify = promisify(jwt.verify)
app.use(cookieParser())
const payload = "9347763131"
const {PORT , DB_USERNAME , DB_PASSWORD,SECRET_KEY} =process.env

app.get("/signin",async function(req,res){
    try{
        const authToken = await promisifyjwtSignin({data : payload},SECRET_KEY,{expiresIn : "1hr",algorithm:"HS256"})
        res.cookie("jwt",authToken,{maxAge:10000000,htpOnly : true})
        res.status(200).json({
            status : "successfully authenticated",
            authToken
        })
    }
    catch(err){
        res.status(400).json({
            status:"failed",
            message : err.message
        })
    }
})


app.get("/verify",async function(req,res){
    try{
        const token = req.cookies.jwt
        const decodedtoken  = await promisifyjwtverify(token , SECRET_KEY)
        res.status(200).json({
            status : "success",
            decodedtoken
        })

    }
    catch(err){
        res.status(400).json({
            status:"failed",
            message:err.message
        })
    }
})




app.listen(PORT , ()=>{
    console.log(`server started at port ${PORT}`) 
})