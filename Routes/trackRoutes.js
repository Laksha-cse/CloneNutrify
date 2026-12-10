//1.
const express = require('express');
//2.
const router = express.Router();
//3.
const{AddFoodTrack,TrackById,TrackByDate} = require('../Controllers/trackController');
//4.
const{Middleware,AdminMiddleware}= require('../Middlewares/authMiddleware')
//5.
router.post("/addFoodTrack",Middleware,AddFoodTrack)
//6.
router.get("/mytrack/:id",Middleware,TrackById);
//7.
router.get("/mytrack/:id/:date",Middleware,TrackByDate)
//8.
module.exports = router;