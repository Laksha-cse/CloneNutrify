//1.
const trackModel = require('../models/Trackschema')

//2.
const AddFoodTrack = async(req,res)=>{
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
}

//3.
const TrackById = async(req,res)=>{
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
}

//4.
const TrackByDate = async(req,res)=>{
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
    
}
module.exports = {AddFoodTrack,TrackById,TrackByDate};
