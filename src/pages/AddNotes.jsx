//AddNotes.jsx
import React, { useState } from "react";
import { Link , Routes, Route} from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";


export default function AiNotes() {
  const [text, setText] = useState("");           // User input
  const [aiResponse, setAiResponse] = useState(""); // AI output
  const [loading, setLoading] = useState(false);

  const handleAiSummary = async () => {
    if (!text.trim()) return alert("Please enter some text!");
    try {
      setLoading(true);
      const res = await axios.post(`http://localhost:5000/api/summary`, { text });
      setAiResponse(res.data.result);
    } catch (error) {
      console.error("Backend response error:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAiNotes = async () => {
    if (!text.trim()) return alert("Please enter some text!");
    try {
      setLoading(true);
      const res = await axios.post(`http://localhost:5000/api/ai-notes`, { text });
      setAiResponse(res.data.result);
    } catch (error) {
      console.error("Backend response error:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

   const handleAiQA = async () => {
    if (!text.trim()) return alert("Please enter some text!");
    try {
      setLoading(true);
      const res = await axios.post(`http://localhost:5000/api/qa`, { text });
      setAiResponse(res.data.result);
    } catch (error) {
      console.error("Backend response error:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      
      <h2 className="text-gray-500">
        Unleash the full power of AI to organize, summarize, and supercharge your notes like never before.
      </h2>

      <div className="w-full max-w-7xl flex mx-auto mt-10 gap-10">
        <div className="flex-1">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here..."
            className="w-full h-[500px] p-4 rounded-2xl border border-gray-400 resize-none text-gray-700 focus:outline-none focus:border-blue-500"
          />

          <div className="flex items-center justify-center gap-4 mt-3">
            <div className='flex items-center justify-center gap-40 mt-3 bg-gradient-to-br from-gray-200 to-gray-400 h-28 w-full max-w-7xl rounded-2xl'>
  <button onClick={()=>handleAiSummary()} className='bg-gradient-to-br from-emerald-200 to-emerald-400 p-3 rounded-xl font-bold flex-1 max-w-[120px] hover:bg-emerald-300'>AI Summary</button>
  <button onClick={()=>handleAiNotes()} className='bg-gradient-to-br from-emerald-200 to-emerald-400 p-3 rounded-xl font-bold flex-1 max-w-[120px] hover:bg-emerald-300'>AI Notes</button>
  <button onClick={()=>handleAiQA()} className='bg-gradient-to-br from-emerald-200 to-emerald-400 p-3 rounded-xl font-bold flex-1 max-w-[120px] hover:bg-emerald-300'>AI Q/A</button>
</div>
          </div>

          {/* AI Response */}
          {loading && <p className="mt-2 text-gray-500 font-semibold">Generating...</p>}
          {!loading && aiResponse && (
            <div className="mt-4 p-4 bg-white rounded-2xl border border-gray-300 max-h-[500px] overflow-auto text-black">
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
     
    </div>
  );
}
