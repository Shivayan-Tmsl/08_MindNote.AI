//NoteDetails.jsx
import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import ReactMarkdown from "react-markdown";

const NoteDetails = () => {
    const {id} = useParams();
    const [note, setNote] = useState(null);
    useEffect(() => {
        axios.get(`/api/notes/${id}`).then(res => setNote(res.data)).catch(err => console.err(err));
      
    }, [id]);

    if(!note) return <p>Loading...</p>
  return (
    <div>
        <h1 className='text-2xl font-bold'>{note.title}</h1>
        
                 
                    <div className="mt-4 p-4 bg-white rounded-2xl border border-gray-300 h-full overflow-auto text-black">
                      <ReactMarkdown
                        children={note.content}
                        components={{
                          h1: ({ node, ...props }) => <h1 className="text-3xl font-bold text-black my-2" {...props} />,
                          h2: ({ node, ...props }) => <h2 className="text-2xl font-bold text-black my-2" {...props} />,
                          h3: ({ node, ...props }) => <h3 className="text-xl font-bold text-black my-2" {...props} />,
                          strong: ({ node, ...props }) => <strong className="font-bold text-black" {...props} />,
                          li: ({ node, ...props }) => <li className="ml-6 list-disc my-1" {...props} />,
                        }}
                      />
                    </div>
                
      
    </div>
  )
}

export default NoteDetails
