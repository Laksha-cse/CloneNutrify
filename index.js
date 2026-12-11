//1.
const express = require('express')
//2.
const mongoose = require('mongoose');
//3.
const bcrypt = require('bcrypt');
//4.
const jwt = require('jsonwebtoken');
//8.use the model exported in Userschemq.js
const userModel = require('./models/Userschema')
//13.use foodshema exported in  foodschema.js
const foodModel  = require('./models/Foodschema')
//14.use trackschema exported in trackschema
const trackModel = require('./models/Trackschema')
//import dotenv
require('dotenv').config();
//import hrlmet
const helmet = require('helmet')
//import express range limit
const limiter = require('express-rate-limit')

const cors = require('cors')
//5.creating a server
const app = express();
//9.get data user
app.use(express.json())
//apply helmet
app.use(helmet())

app.use(cors())
//apply rate limit
const rateLimit = limiter.rateLimit({
    windowMs:5*60*1000,
    limit : 5,
    message : "please try after 5 minutes"
})
app.use("/login",rateLimit)
app.use("/register",rateLimit)


//10.register endpoint
app.post("/register",(req,res)=>{
    let userCred = req.body;
    try{
        bcrypt.hash(userCred.password,10,async(err,hpass)=>{
            if(hpass)
            {
                userCred.password = hpass;
                let data = await userModel.create(userCred);
                res.status(201).send({"message" : " registered successfully"})
            }
        })
       
    }
    catch(err){
        console.log(err)
    }
})
//11.login endpoint(post = get data from client)
app.post("/login",async(req,res)=>{
    let userCred = req.body;
    try{
        let data = await userModel.findOne({email:userCred.email})
        if(!data)
        {
            res.send({"message" : "user not found"})
        }
        else
        {
            bcrypt.compare(userCred.password,data.password,(err,success)=>{
                if(success)
                {
                    jwt.sign({_id: data._id,role: data.role,email: data.email},process.env.secret_key,(err,token)=>{
                        res.send({"message":"user login successful","token" : token})
                    })
                }
                else{
                    res.send({"message":"token not generated"})
                }
            })
        }

    }
    catch(err){
        console.log(err)
    }
})


app.get("/foods",middleware,async(req,res)=>{
    try{
        let data = await foodModel.find()
        res.send(data)
    }
    catch(err)
    {
        console.log(err)
    }
})


//searching for specific food item
app.get("/foods/:name",async (req,res)=>{
        let userFood = req.params.name
        try{
            let data =  await foodModel.find({name:{$regex : userFood,$options:'i'}})
            if(!data)
            {
                res.status(404).send({"message" : "food item not found"})
            }
            else{
                res.status(200).send(data)
            }
        }
        catch(err)
        {
            res.status(500).send({"message":"server failed to load"})
            console.log(err)
        }
})

//add food data into track
app.post("/addFoodTrack",async(req,res)=>{
    let userData = req.body;
    try{
        let data = await trackModel.create(userData);
        res.status(201).send({"message" : "food item added to track"})
    }
    catch(err)
    {
        res.status(500).send({"message":"server failed to load"})
        console.log(err)
    }
})

//tracking my food i have eaten
app.get("/mytrack/:id",async(req,res)=>{
    let id = req.params.id;
    try{
        let data = await trackModel.find({userId:id}).populate('foodId');
        res.status(200).send(data)

    }
    catch(err)
    {
        res.status(500).send({"message":"server failed to load"})
        console.log(err)
    }
})

//getting track data on a specific date
app.get("/mytrack/:id/:date",async(req,res)=>{
    let id=req.params.id;
    let userDate=new Date(req.params.date);
    let stringDate=userDate.getDate()+"/"+(userDate.getMonth()+1)+"/"+userDate.getFullYear()  //coverting date to string
  
     try{
        let data = await trackModel.find({userId:id,date:stringDate}).populate('userId').populate('foodId')
        res.status(200).send(data)
     }
     catch(err){
     res.status(500).send({"message":"server failed to load"})
     console.log(err)
    }
    
})

//middleware
function middleware(req,res,next){
      let auth=req.headers.authorization;  //is user giveing authorization header or not
      if(!auth){
        res.status(401).send({"message":"Unauthorized user"})  //status code 401 for unauthorized user
      }
      else{ //for sending token
       let token=auth.split(" ")[1]; //for getting only token
       if(!token){ //if token not passed
        res.status(401).send({"message":"Unauthorized user"})
       }
       else{
        jwt.verify(token,process.env.secret_key,(err,success)=>{
            if(success){
                req.user = success;
                console.log(success);
                next()
            }
            else{
                res.status(401).send({"message":"invalid token"})
            }
        })
       }
      }
}
//users endpoint
app.get("/users",middleware,async(req,res)=>{
    try{
        let data = await userModel.find()
        res.status(200).send(data)
    }
    catch(err){
        res.send({"message" : "server failed to load"})
        console.log(err)
    }
})
//auth middleware
function AuthMiddleware(req,res,next){
    if(req.user.role != "admin"){
        res.status(401).send("only admins are allowed")
    }
    else{
        next()
    }
}
//add new food
app.post("/addfood",middleware,AuthMiddleware,async(req,res)=>{
    let userData = req.body;
    try{
        let data = await foodModel.create(userData)
        res.status(201).send({"message" : "food item added"})
    }
    catch(err)
    {
        res.status(500).send({"message":"server failed to load"})
    }
})


//7.connecting to database
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("connected to database");
})
.catch((err)=>{
    console.log(err);
})
//6.port number
app.listen(process.env.port,()=>{
    console.log("server start at port number 3000")
})