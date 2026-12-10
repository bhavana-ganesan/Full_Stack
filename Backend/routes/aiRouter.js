const express=require('express');

const aiRouter=express.Router();

const {askOpenRouter,askGemini}=require('../controllers/aiController');

const limiter=require('../middleware/rateLimiter')

aiRouter.post('/gemini',limiter,askGemini);

aiRouter.post('/openrouter', limiter, askOpenRouter);

module.exports=aiRouter;