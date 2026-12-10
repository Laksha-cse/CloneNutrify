//1.
const express = require('express')
//2.
const router = express.Router();
//3.
const{Login,Register,GetUsers} = require('../Controllers/userControllers');
//6.
const rateLimit = require('../Middlewares/rateLimiter')
const {Middleware,AdminMiddleware} = require('../Middlewares/authMiddleware')
//4.
router.post("/login",rateLimit,Login)
//5.
router.post("/register",rateLimit,Register)
//7.
router.get("/all",Middleware,AdminMiddleware,GetUsers)
//8.
module.exports = router;