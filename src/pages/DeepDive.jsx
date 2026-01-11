import React from 'react';
import { useState } from 'react'
import ReactMarkdown from "react-markdown";
import axios from 'axios';
import { Link } from 'react-router-dom';

const DeepDive = () => {

    const [text, setText] = useState(""); 
    const [loading, setLoading] = useState(false);
    const [aiResponse, setAiResponse] = useState(""); 

    const handleAiResearch = async () => {
      if (!text.trim()) return alert("Please enter some text!");
    try {
      setLoading(true);
      const res = await axios.post(`http://localhost:5000/api/research/`, { text },{
        headers: {
          "auth-token": localStorage.getItem("token")
        }
      });
      setAiResponse(res.data.result);
    } catch (error) {
      console.error("Backend response error:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
    }
    
  return (
    <div className=''>
      <h2 className="text-gray-500">
        Research made effortless, insights made powerful - with DeepDive
      </h2>
       <div className='flex items-center justify-center mt-10'>
      <div className=' lg:w-2xl sm:w-96 md:w-xl border-black  bg-gradient-to-br from-purple-100 to-purple-400 h-32 rounded-3xl flex items-center justify-center'>
        <input type="text" placeholder='Enter your research topic...' value={text} onChange={(e) => setText(e.target.value)} className='lg:w-xl sm:w-80 md:w-96 h-16 border-none focus:outline-none ml-4' />
        <button onClick={() => handleAiResearch()} className='lg:w-28 sm:w-24 h-12  bg-violet-800 hover:bg-violet-900 font-bold rounded-xl mr-4'>Research</button>
      </div></div>
      <div className='flex flex-col  items-center justify-center'>
        {loading && <p className="mt-2 text-gray-500 font-semibold">Generating...</p>}
                  {!loading && aiResponse && (
                    <div className="mt-4 p-4 bg-white rounded-3xl border border-gray-300 max-h-[500px] overflow-auto text-black w-full max-w-7xl ">
                      <ReactMarkdown
                        children={aiResponse}
                        components={{
                          h1: ({ node, ...props }) => <h1 className="text-3xl font-bold text-black my-2" {...props} />,
                          h2: ({ node, ...props }) => <h2 className="text-2xl font-bold text-black my-2" {...props} />,
                          h3: ({ node, ...props }) => <h3 className="text-xl font-bold text-black my-2" {...props} />,
                          strong: ({ node, ...props }) => <strong className="font-bold text-black" {...props} />,
                          li: ({ node, ...props }) => <li className="ml-6 list-disc my-1" {...props} />,
                        }}
                      />
                    </div>
                  )}

      </div>
     
      
    </div>
  )
}

export default DeepDive
