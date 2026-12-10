const rateLimit=require('express-rate-limit');

const limiter=rateLimit({
    windowMs:60*1000,
    limit:1,
    message:{
        success:false,
        message:"Too Many Request,Please Try Again later"
    }
})

module.exports=limiter