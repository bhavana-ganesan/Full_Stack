
const {openRouter,gemini}=require('../config/ai');
const sanitizeHtml=require('sanitize-html');

const askOpenRouter=async(req,res)=>{
    
}

const askGemini=async(req,res)=>{
    try{
        const {question}=req.body;

        if(typeof question!=='string'||!question.trim()){
            return res.status(400).json({
                message:"Enter the Question"
            })
        }

        const response=await gemini.models.generateContent({
            model:"gemini-3.8-flash",
            contents:question,
            
        })

        const answer=sanitizeHtml(response.text||" ",{
            allowedTags:['p','b','h1','h2','strong','table'],
            allowedAttributes:{}
        })

        res.status(200).json({
            success:true,
            message:answer
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:"API Fetch Failed",
            err
        })
    }
}

module.exports={askOpenRouter,askGemini};