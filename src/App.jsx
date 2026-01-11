//App.jsx
import React from 'react';
import { BrowserRouter, Link, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import logo from './assets/logo.png';
import Home from './pages/Home';

import MyNotes from './pages/MyNotes';

import PDF2Notes from './pages/PDF2Notes';
import QPredict from './pages/QPredict';
import Audio2Note from './pages/Audio2Note';
import DeepDive from './pages/DeepDive';
import NoteDetails from './pages/NoteDetails';
import Signup from './pages/Signup';
import Login from './pages/Login';
import LandingPage from './pages/LandingPage';

function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

function App() {
  const location = useLocation();
  const hideHeaderRoutes = ["/", "/login-page", "/signup-page", "/app"];
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (<>
    <div className='bg-gradient-to-br from-blue-100 to-purple-200'>


      <div className="relative min-h-screen flex flex-col">
        {!shouldHideHeader && (<header className='"w-full flex flex-wrap items-center gap-3 px-3 py-3 border-b border-b-blue-100
                  lg:grid lg:grid-cols-6 lg:gap-9'>
          <Link to="/app"> <img src={logo} alt="logo" className='lg:w-32 object-contain sm:w-24 w-20' /> </Link>
          <Link to="/my-notes" className='p-4
    text-xs sm:text-sm lg:text-base rounded-4xl flex justify-center items-center bg-gradient-to-br from-purple-200 to-purple-800 text-black font-bold min-w-fit '>My Notes </Link>

          <Link to="/pdf-notes" className="p-4
    text-xs sm:text-sm lg:text-base rounded-4xl flex justify-center items-center font-bold bg-gradient-to-br from-purple-200 to-purple-800 min-w-fit ">
            PDF2Notes
          </Link >
          <Link to="/QPredict" className="p-4
    text-xs sm:text-sm lg:text-base rounded-4xl flex justify-center items-center font-bold bg-gradient-to-br from-purple-200 to-purple-800 min-w-fit ">
            QPredict
          </Link >
          <Link to="/Audio2Note" className="p-4
    text-xs sm:text-sm lg:text-base rounded-4xl flex justify-center items-center font-bold bg-gradient-to-br from-purple-200 to-purple-800 min-w-fit ">
            Audio2Note
          </Link >
          <Link to="/deepdive" className="p-4
    text-xs sm:text-sm lg:text-base rounded-4xl flex justify-center items-center font-bold bg-gradient-to-br from-purple-200 to-purple-800 min-w-fit ">
            DeepDive
          </Link >
        </header>)}
        <main className='sm:p-8 px-4 py-8 w-full min-h-[calc(100vh-73px)]'>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/signup-page" element={<Signup />} />

            <Route path="/login-page" element={<Login />} />
            <Route path="/app" element={<Home />} />
            <Route path="/my-notes" element={<MyNotes />} />


            <Route path="/pdf-notes" element={<PDF2Notes />} />
            <Route path="/QPredict" element={<QPredict />} />
            <Route path="/Audio2Note" element={<Audio2Note />} />
            <Route path="/deepdive" element={<DeepDive />} />
            <Route path="/notes/:id" element={<NoteDetails />} />
          </Routes>
        </main>
      </div>


    </div>

  </>
  )
}
export default AppWrapper