//Card.jsx
import React from 'react'
import { Link } from 'react-router-dom'


const Card = ({note}) => {
  const shortTitle = note.title.split(" ").slice(0, 8).join(" ")+ "...";
  return (
    <div className='bg-gradient-to-br from-purple-100 to-purple-300 rounded-2xl w-60 h-72 font-bold text-black flex flex-col items-center  justify-center p-5 shadow-2xl hover:shadow-[0_0_15px_rgba(167,139,250,0.6)] transition-shadow duration-300'>
      <h2>{shortTitle}</h2>
      <Link to={`/notes/${note._id}`} className='text-purple-900 font-semibold' >View</Link>
    </div>
  )
}

export default Card
