import React, { useState } from 'react'
import {z} from 'zod';
import {useNavigate} from 'react-router-dom';
import axios from 'axios';
const Login = () => {
    const [user,setUser] = useState({
        
    })

    const navigate=useNavigate();
    const API='https://full-stack-aot0.onrender.com'
    const userSchema = z.object({
        email : z.string().email("Invalid Email"),
        password : z.string().min(8,"Enter atleast 8 characters")
    })

    const handleChange = (e) =>{
        const {name,value} =e.target;
        setUser({...user,[name]:value});
    } 

    const handleSubmit =async(e) =>{
        e.preventDefault();
        const response=userSchema.safeParse(user);
        console.log(user)
        if(response.success){
             try{
                const userData=await axios.post(`${API}/user/login`,user,{
                    withCredentials:true
             }); 
             if(!userData){
             alert('Invalid Login');
             }
             alert('Login Successfully');
             navigate('/dashboard');
             }catch(err){
                alert(err);
             }
            }    
            else{
                alert(data.error.issues[0].message);
                console.log(data);

            } 
        
 }
  return (
    <div>
        <form onSubmit={(e)=>handleSubmit(e)}>
            <label>Email:</label>
            <input type="email" 
            placeholder="Enter the email"
            name='email'
            value={user.email}
            onChange={(e)=>handleChange(e)} />
            <br></br>
            <br></br>
            <label>Password:</label>
            <input type="password" 
            placeholder="Enter the password"
            name='password'
            value={user.password}
            onChange={(e)=>handleChange(e)}/>
            <br></br>
            <br></br>
            <button type="Submit">Submit</button>
        </form>
        {/* <p>{message}</p> */}
    </div>
  )
}

export default Login