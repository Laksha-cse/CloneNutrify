const mongoose = require ('mongoose')

const connectDb = () => {
    try{
        let data = mongoose.connect(process.env.MONGO_URL)
        console.log("connected to database")
    }
    catch(err)
    {
        console.log(err,"Failed to connect with mongoDB")
    }
   
}
module.exports = connectDb;