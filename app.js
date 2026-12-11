//1.
const express = require('express');
//2.
const helmet = require('helmet');
//3.
const cors = require('cors')


//4.
const userRoutes = require('./Routes/userRoutes');
const trackRoutes = require('./Routes/trackRoutes');
const foodRoutes = require('./Routes/foodRoutes');


//2.creating server
const app = express()


//3.applying security and middleware to every routes
app.use(express.json())
app.use(helmet())
app.use(cors())

//routes(updating endpoints)
app.use("/api/users",userRoutes);
app.use("/api/tracks",trackRoutes);
app.use("/api/foods",foodRoutes);

app.get('/', (req, res) => {
    res.send('Nutrify Backend is running successfully!');
});
//export
module.exports = app;


