//MyNotes.jsx
import React from 'react';
import Card from '../components/Card';
import { useState, useEffect } from 'react';
import axios from 'axios';

const MyNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);  // Add loading state
  const [error, setError] = useState(null); 
  useEffect(() => {
    axios.get("/api/notes" , {
      headers: {
        "auth-token": localStorage.getItem("token")
      }
  })
      .then(res => {
        // Ensure res.data is an array before setting it
        if (Array.isArray(res.data)) {
          setNotes(res.data);
        } else {
          console.error("API did not return an array:", res.data);
          setNotes([]);  // Fallback to empty array
          setError("Invalid data received from server.");
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching notes:", err);
        setError("Failed to load notes. Please try again.");
        setNotes([]);  // Ensure notes remains an array
        setLoading(false);
      });
  }, []);
  if (loading) {
    return <p>Loading notes...</p>;  // Show loading indicator
  }
  if (error) {
    return <p className='text-red-500'>{error}</p>;  // Show error message
  }

    
  
  return (
    <div>
      <h2 className='text-gray-500'>Review, Reflect, and Reuse-Your AI Notes at a Glance</h2>
      <h1 className='text-2xl font-bold mb-4'>My Notes</h1>
      {notes.length === 0 ? (
        <p className='text-gray-500'>No notes yet...</p>
      ) : (
        <div className='grid gap-6  sm:grid-cols-2 lg:grid-cols-5'>{notes.map(note => (<Card  key = {note._id} note={note}  />
      ))}
      </div>
      )}
    </div>
  )
}

export default MyNotes
