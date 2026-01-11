import React from 'react';
import { useNavigate } from 'react-router-dom';
import icon1 from '../assets/icon1.png';
import icon2 from '../assets/icon2.png';
import icon3 from '../assets/icon3.png';
import icon4 from '../assets/icon4.png';

const Home = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  return (
    
    <div className = 'flex justify-center items-center '>
      <button onClick={() => navigate('/my-notes')} className='flex fixed right-4 top-4 bg-gradient-to-br from-purple-200 to-violet-600 text-black font-bold p-4 rounded-3xl lg:w-48 items-center justify-center sm:w-14 md:w-24'>My Notes</button>
      <div className = 'flex flex-col gap-7'>
	<div className='font-bold lg:text-6xl flex justify-center bg-gradient-to-r from-blue-800 to-purple-500 bg-clip-text text-transparent sm:text-4xl '>MINDNOTE.AI</div>
      <div className='font-bold lg:text-4xl flex justify-center bg-gradient-to-r from-blue-400 to-violet-900 bg-clip-text text-transparent sm:text-2xl'>Welcome, {user?.name} !</div>
      <div className='text-gray-500 lg:w-2xl flex justify-center items-center sm:w-40 md:w-2xl'>Your personal AI - study assistant . Dive into the powerful features to ace your exams. </div>

      <div className='flex justify-center items-center'>
      <div className='grid gap-20 sm:grid-cols-1 lg:grid-cols-2  '>
        <div onClick={() => navigate('/pdf-notes')} className='flex flex-col bg-gradient-to-br from-white to-purple-400 rounded-3xl lg:w-64 lg:h-96 p-6 hover:scale-105 transition-transform duration-300 shadow-lg justify-center items-center sm:w-48 sm:h-72 md:w-64 md:h-96'>
          <img src={icon1} alt="" />
        
        <p>Upload your study materials in PDF format and let our AI generate concise and comprehensive notes for you.</p>
        </div>

         <div onClick={() => navigate('/Audio2Note')} className='flex flex-col bg-gradient-to-br from-white to-purple-400 rounded-3xl lg:w-64 lg:h-96 p-6 hover:scale-105 transition-transform duration-300 shadow-lg justify-center items-center sm:w-48 sm:h-72 md:w-64 md:h-96'>
          <img src={icon2} alt="" />
        
        <p>Upload your recorded lectures and let our AI generate concise and comprehensive notes for you.</p>
        </div>

         <div onClick={() => navigate('/QPredict')} className='flex flex-col bg-gradient-to-br from-white to-purple-400 rounded-3xl lg:w-64 lg:h-96 p-6 hover:scale-105 transition-transform duration-300 shadow-lg justify-center items-center sm:w-48 sm:h-72 md:w-64 md:h-96'>
          <img src={icon3} alt="" />
        
        <p>Identifies probable examination questions .</p>
        </div>

        

         <div onClick={() => navigate('/deepdive')} className='flex flex-col bg-gradient-to-br from-white to-purple-400 rounded-3xl lg:w-64 lg:h-96 p-6 hover:scale-105 transition-transform duration-300 shadow-lg justify-center items-center sm:w-48 sm:h-72 md:w-64 md:h-96'>
          <img src={icon4} alt="" />
        
        <p>Facilitates research - oriented exploration of topics.</p>
        </div>

        </div>
        </div>
    </div>
    </div>
  )
}

export default Home
