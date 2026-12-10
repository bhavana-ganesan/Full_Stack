const dotenv=require('dotenv');
dotenv.config();
const express=require('express');
const egRouter =require('./routes/egRouter');
const todoRouter=require('./routes/todoRouter');
const cors=require('cors');
const helmet =require('helmet');
const errorMiddleware=require('./middleware/errorMiddleware');
const userRouter=require('./routes/userRouter')
const fileRouter=require('./routes/fileRouter');
const cookieParser=require('cookie-parser');
const aiRouter=require('./routes/aiRouter');
const app=express();

app.use(express.json());
app.use(cors({
    origin:'https://full-stack-six-pink.vercel.app/',
    credentials:true
}));
app.use(helmet());
app.use(cookieParser());

app.use(egRouter);
app.use('/todo',todoRouter);
app.use('/user',userRouter);
app.use('/file',fileRouter);
app.use('/chat',aiRouter);
app.use(errorMiddleware);



module.exports=app;