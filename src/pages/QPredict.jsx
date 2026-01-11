import React from 'react'
import { useState } from 'react';
import ReactMarkdown from "react-markdown";
import Upload from '../components/Upload';

const QPredict = () => {
  const [file, setFile] = useState(null);
  const [year, setYear] = useState("");
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("");
  
  

  const handlePredict = async(type) => {
    if (!text.trim()) return alert("Please enter some text!");
    try {
      setLoading(true);
      const res = await axios.post(`http://localhost:5000/api/notes/${type}`, { subject,papers });
      setAiResponse(res.data.result);
    } catch (error) {
      console.error("Backend response error:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
    
  }
  
  return (
    <div className=''  >
     
      <h2 className="text-gray-500">
        Let AI forecast your next question paper. Upload minimum 3 years past papers.</h2>
        <div className=' flex flex-col justify-center items-center mt-8 '>
        <Upload />
        </div>


        
      
    </div>
  )
}

export default QPredict
