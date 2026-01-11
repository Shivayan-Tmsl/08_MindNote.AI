import React from 'react';
import { useState} from 'react';
import axios from "axios";
import ReactMarkdown from "react-markdown";

const Upload = () => {
    const [file, setFile] = useState(null);
    const [year, setYear] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [prediction, setPrediction] = useState("");
    const [loading, setLoading] = useState(false);

    const handleUpload = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("file",file);
        formData.append("year",year);
        formData.append("subject",subject);

        try {
            
            
            const res = await axios.post("http://localhost:5000/api/upload",formData,{
              headers: {
              "auth-token": localStorage.getItem("token")
              }
            });
            setMessage(res.data.message);
        } catch (error) {
            console.error(error);
            setMessage("Upload failed!");
            
        }
    
      
    };

    const handlePredict = async () => {
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/qpredict", { subject });
      setPrediction(res.data.prediction);
    } catch (err) {
      console.error(err);
    }finally {
      setLoading(false);
    }
  };
    
  return (
    <div className=''>
    <div className='bg-gradient-to-br from-purple-100 to-purple-400 rounded-2xl flex flex-col w-full max-w-md p-6   '>
    
        <form onSubmit={handleUpload} className='flex flex-col gap-4 '>
            <input type="text" placeholder='Subject' value={subject} onChange={(e)=> setSubject(e.target.value)} className='p-3 rounded-3xl bg-gradient-to-br from-purple-300 to-purple-700 text-black' />
             <input type="text" placeholder='Year' value={year} onChange={(e)=> setYear(e.target.value)} className='p-3 rounded-3xl bg-gradient-to-br from-purple-400 to-purple-600 text-black' />
              <input type="file" accept='application/pdf'  onChange={(e)=> setFile(e.target.files[0])} className='p-3  rounded-3xl bg-gradient-to-br from-purple-400 to-purple-600 text-black' />
              <button className='bg-violet-800 hover:bg-violet-900 py-2 rounded-3xl font-bold'>Upload</button>
              
        
        
        
      
    
    
    
    <button onClick={handlePredict} className='bg-violet-800 hover:bg-violet-900 py-2 rounded-3xl font-bold '>Predict</button>
    </form>
    </div>
    <div className='flex flex-col  items-center justify-center'>
    {loading && <p className="mt-2 text-gray-500 font-semibold">Generating...</p>}
              {!loading && prediction && (
                <div className="mt-4 p-4 bg-white rounded-2xl border border-gray-300 max-h-[500px] overflow-auto text-black">
                  <ReactMarkdown
                    children={prediction}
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

export default Upload;
