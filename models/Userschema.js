//1.import mongoose
const mongoose = require('mongoose');
//2.creation of schema
let userschema = mongoose.Schema({
    name : {
        type : String,
        required : [true,"name is required"],
        minLength : [3,"atleast 3 characters needed"]
    },
    age : {
        type : Number,
        required : [true,"age is required"],
        min : [18,"age should be  greater than 18"]
    },
    email :{
        type : String,
        unique : [true,"email already registered"],
        required  : [true,"please pass email"]
    },
    password : {
        type : String,
        required : [true,"password is required"],
        minLength : [8,"min 8 characters needed"]
    },
    height : {
        type : Number,
        required : [true,"height field is mandatory"],
    },
    weight : {
        type : Number,
        required : [true,"weight field is required"]
    },
    role : {
        type : String,
        required : [true,"role is required"],
        enum : ["user","admin"]
    }
},{timestamps:true})
//3.create model
let userModel = mongoose.model("users",userschema);
//4.export model
module.exports = userModel;
