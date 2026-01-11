import React from 'react';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';
import Audio2note from '../assets/Audio2note.png';
import Card from '../assets/Card.png';
import deepdive from '../assets/deepdive.png';
import pdf2note from '../assets/pdf2note.png';
import qpredict from '../assets/qpredict.png';

const LandingPage = () => {
  return (
    <div>
        <div className='flex flex-col justify-center items-center gap-4 mt-8'>
      <h1 className='lg:text-8xl bg-gradient-to-r from-purple-700 to-purple-900 bg-clip-text text-transparent text-bold sm:text-4xl '>Welcome To</h1>
      <div className='lg:text-6xl bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent flex gap-10 font-bold sm:text-2xl '>MINDNOTE.AI </div>
      <div className='flex flex-col gap-2 items-center justify-center'>
      <p className='text-gray-500 '>No more messy notes - get clear, accurate AI - powered study material anytime.</p>
      <p className='text-gray-500 '>Turn any book, PDF, or audio into smart, organized notes in seconds.</p>
      <div className='flex gap-8 mt-6'>
      <Link to="/signup-page" className='lg:w-48 p-4 mb-2  rounded-3xl  flex justify-center items-center bg-gradient-to-br from-purple-300 to-purple-800 text-black font-bold sm:w-32 md:w-32 '>Signup</Link>
                
                <Link to="/login-page"  className="lg:w-48 p-4 mb-2 rounded-3xl  flex justify-center items-center font-bold bg-gradient-to-br from-purple-300 to-purple-800 sm:w-32  md:w-32">
                            Login
                          </Link ></div>
      </div>
      </div>
      <div className='text-gray-500 mt-11 flex flex-col justify-center items-center gap-3'>
      <p>Turn long pdfs to concise notes, boring lectures to easy-to-learn notes, and store your notes in form of beautiful cards.</p>
      <p>MindNote.AI takes your learning to a next level.</p>
      </div>
      <div className='flex justify-center items-center mt-12'>
      <div className='grid  gap-5 gap-x-28 gap-y-16 sm:grid-cols-1 lg:grid-cols-2'>
        <div className='flex flex-col items-center justify-center gap-5 text-gray-500'>
        <img src={pdf2note} alt="" className='w-96 h-64 rounded-3xl shadow-2xl shadow-gray-500 hover:shadow-[0_0_15px_rgba(167,139,250,0.6)] transition-shadow duration-300 border border-purple-300' />
        <p>Convert pdfs to exam - ready notes</p></div>
        <div className='flex flex-col items-center justify-center gap-5 text-gray-500'>
        <img src={Audio2note} alt="" className='w-96 h-64 rounded-3xl shadow-2xl shadow-gray-500 hover:shadow-[0_0_15px_rgba(167,139,250,0.6)] transition-shadow duration-300 border border-purple-300' />
        <p>Covert audio lectures to short and concise notes</p></div>

        <div className='flex flex-col items-center justify-center gap-5 text-gray-500'>
        <img src={qpredict} alt="" className='w-96 h-64 rounded-3xl shadow-2xl shadow-gray-500 hover:shadow-[0_0_15px_rgba(167,139,250,0.6)] transition-shadow duration-300 border border-purple-300' />
        <p>Predict the questions and ace your exams</p></div>

        <div className='flex flex-col items-center justify-center gap-5 text-gray-500'>
        <img src={Card} alt="" className='w-96 h-64 rounded-3xl shadow-2xl shadow-gray-500 hover:shadow-[0_0_15px_rgba(167,139,250,0.6)] transition-shadow duration-300 border border-purple-300' />
        <p>Store your notes in form of attractive cards</p></div>
        
      </div></div>
    </div>
  )
}

export default LandingPage
