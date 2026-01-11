//signup-page
import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";

const Signup = () => {
    
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = async(e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/signup", {
                name,
                email,
                password
                
            });
            const data = res.data;
            if(data.success){
                navigate("/login-page");

            }
        } catch (error) {
            console.error(error);
        }
      
    }
    
  return (
    <div className='flex justify-center items-center flex-col gap-4'>
        <h1 className='text-6xl text-purple-900 text-bold'>Sign up</h1>
        <p className='text-4xl text-purple-700 text-bold'>Sign up to continue</p>
        <form onSubmit={handleSignup} className='flex flex-col gap-8 justify-center items-center lg:w-3xl h-96 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-400 mt-16 sm:w-xl md:w-2xl'>
            <input type="name" placeholder='Enter Name' onChange={(e)=>setName(e.target.value)} className='lg:w-xl bg-gradient-to-br from-purple-300 to-purple-700 p-3 rounded-3xl sm:w-80 md:w-80' />
            <input type="email" placeholder='Enter Email' onChange={(e)=>setEmail(e.target.value)} className='lg:w-xl bg-gradient-to-br from-purple-300 to-purple-700 p-3 rounded-3xl sm:w-80 md:w-80' />
            <input type="Password" placeholder='Enter Password' onChange={(e)=>setPassword(e.target.value)} className='lg:w-xl bg-gradient-to-br from-purple-300 to-purple-700 p-3 rounded-3xl sm:w-80 md:w-80' />
            <button type='submit' className='lg:w-xl p-4 bg-gradient-to-br from-purple-500 to-purple-800 rounded-3xl text-bold sm:w-80 md:w-80'>SignUp</button>

        </form>
      
    </div>
  )
}

export default Signup
