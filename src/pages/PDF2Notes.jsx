import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import ReactMarkdown from "react-markdown";



const PDF2Notes = () => {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [note, setNote] = useState("")

  const handleUpload = async(e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("file",file);
        try {
          setLoading(true);
          const res = await axios.post("http://localhost:5000/api/uploadPDF",formData,{
            headers: {
              "auth-token": localStorage.getItem("token")
            }
          });
          setNote(res.data.note)
          
        } catch (error) {
          console.error(error);
          
        }finally{
          setLoading(false);
        }
    
  }
  
  return (
    <div>
      <h2 className='text-gray-500'>Turn PDFs into perfect notes - instantly</h2>
      <div className='flex justify-center mt-10'>
        <div className='bg-gradient-to-br from-purple-100 to-purple-400 rounded-2xl flex justify-center lg:w-2xl p-6 sm:w-96 md:w-xl'>
        <form onSubmit={handleUpload} className='flex flex-col gap-3 lg:w-xl sm:w-80 md:w-96'>
            
             
              <input type="file" accept='application/pdf'  onChange={(e)=> setFile(e.target.files[0])} className='p-2 rounded-3xl bg-gradient-to-br from-purple-300 to-purple-700' />
              <button type='submit' className='bg-violet-800 hover:bg-violet-900 py-2 rounded-3xl font-bold'>Upload</button>
              
        </form>
        </div>
        </div>
        <div className='flex flex-col  items-center justify-center'>
        {loading && <p className="mt-2 text-gray-500 font-semibold">Generating...</p>}
                              {!loading && note && (
                                <div className="mt-4 p-4 bg-white rounded-2xl border border-gray-300 max-h-[500px] overflow-auto text-black">
                                  <ReactMarkdown
                                    children={note}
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

export default PDF2Notes
