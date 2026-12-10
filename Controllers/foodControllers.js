//1.
const foodModel = require('../models/Foodschema');

//2.
const Foods = async(req,res)=>{
    try{
        let data = await foodModel.find()
        res.send(data)
    }
    catch(err)
    {
        console.log(err)
    }
}

//3.
const Search = async (req,res)=>{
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
}

//4.
const AddNewFood = async(req,res)=>{
    let userData = req.body;
    try{
        let data = await foodModel.create(userData)
        res.status(201).send({"message" : "food item added"})
    }
    catch(err)
    {
        res.status(500).send({"message":"server failed to load"})
    }
}

module.exports = {Foods,Search,AddNewFood};

