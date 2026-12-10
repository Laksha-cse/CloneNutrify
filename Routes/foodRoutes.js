//1.
const express = require('express');
//2.
const router = express.Router();
//3.
const{Foods,Search,AddNewFood} = require('../Controllers/foodControllers')
//4.
const{Middleware,AdminMiddleware}= require('../Middlewares/authMiddleware')
//5.
router.get("/foods",Foods)
//6.
router.get("/foods/name",Search)
//7.
router.post("/addfood",Middleware,AdminMiddleware,AddNewFood)
//8.
module.exports = router;