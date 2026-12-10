//1.
const bcrypt = require('bcrypt');
//2.
const jwt = require('jsonwebtoken');
//3.
const userModel = require('../models/Userschema');






//4.
const Register = (req,res)=>{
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
}

//5.
const Login = async(req,res)=>{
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
}

//6.
const GetUsers = async (req, res) => {
    try {
        let data = await userModel.find({}, "-password").sort({ createdAt: -1 });
        res.status(200).send(data);
    }
    catch (err) {
        console.log(err);
        res.status(500).send({ "message": "server failed to load" });
    }
};

module.exports = {Login,Register,GetUsers};