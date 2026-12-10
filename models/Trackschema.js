//1.
const mongoose = require('mongoose');
//2.
let trackschema = mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "users",
        required : [true,"user ID is mandatory"]
    },
    foodId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "foods",
        required : [true,"FoodId is mandatory"]
    },
    date : {
        type : String,
        default  : new Date().toLocaleDateString()
    },
    quantity : {
        type : Number,
        required : [true,"quantity is required"]
    }
},{timestamps:true})

let trackModel = mongoose.model("tracks",trackschema);

module.exports = trackModel;