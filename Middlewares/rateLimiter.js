//1.
const limiter = require('express-rate-limit')

//2.
const rateLimit = limiter.rateLimit({
    windowMs:5*60*1000,
    limit : 5,
    message : "please try after 5 minutes"
})

//3.
module.exports = rateLimit;