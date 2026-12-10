const dotenv = require('dotenv');
dotenv.config();
const http = require('http');
const {Server} = require('socket.io');
const jwt = require('jsonwebtoken')
const {parse} = require('cookie');
const app = require('./app');
const connectDB = require('./config/db');
const server = http.createServer(app);
const io = new Server(server,{
    cors:{
        origin:true,
        methods : ['GET','POST','PUT','DELETE'],
        credentials : true,
        allowedHeaders:["Content-Type","Authorization"]
    }
})

io.use((socket,next)=>{
    try{
        const token = parse(socket.handshake.headers.cookie).token;
        console.log(token)
        if(!token){
            return next(new Error("Login First"));
        }
        const decoded =  jwt.verify(token, process.env.JWT_SECRET);
        socket.user = decoded;

        console.log("Auth Successfull");
        next();
    
        }catch(error){
           console.log("Auth Not Successfull");
           next(new Error(error.message))
        }
})

io.on('connection',(socket)=>{
    console.log("User Connected");
    console.log("user id : ",socket.user.id);

    socket.on('sendMessage',(data)=>{
        console.log("Message Received");
        // io.emit('receiveMessage',{
        //     senderId : socket.user.id,
        //     message : data
        // });
        socket.broadcast.emit('receiveMessage',{
            senderId : socket.user.id,
            message : data
        });
    })
    // socket.emit('message',`Hello ${socket.id}`);
    // socket.on('welcome',(data)=>{
    //     console.log(data);
    // })
    socket.on('disconnect',()=>{
        console.log("User Disconnected : ", socket.user.id);
    })
})


const PORT = process.env.PORT || 3000;

const connectServer = async ()=>{
    try{
        await connectDB();
        server.listen(PORT,()=>{
            console.log(`Server running on Port : http://localhost:${PORT}`)
        })
    }
    catch(err){
        console.log(err.message);
    }
}
connectServer();