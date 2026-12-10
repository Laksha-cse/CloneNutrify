const app = require('./app');
const connectDb = require('./Config/db');
require('dotenv').config();

const startserver = ()=>{
    connectDb();
    app.listen(process.env.port,()=>{
        console.log(`server is running on port ${process.env.port}`)
    })
}

startserver();