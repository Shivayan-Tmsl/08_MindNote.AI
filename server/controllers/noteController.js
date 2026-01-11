//noteController.js
import axios from "axios";
import Note from "../mongodb/models/note.js";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent";



export const callGemini = async (promptText) => {
  const response = await axios.post(`${GEMINI_URL}?key=${GEMINI_API_KEY}`, {
    contents: [
      {
        parts: [
          { text: promptText }
        ]
      }
    ]
  });

  // Gemini 1.5+ returns content in a different structure
  return response.data.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI";
};

export const getAiSummary = async (req, res) => {
  try {
    const { text } = req.body;
    const aiText = await callGemini(`Summarize this text:\n\n${text}`);
    res.json({ result: aiText });
  } catch (error) {
    console.error("Gemini API error:", error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || error.message });
  }
};



export const getAiNotes = async (req, res) => {
  try {
    const { text } = req.body;
    const aiText = await callGemini(`Convert this text into clear concise study notes in bullet points.Each bullet should capture one key concept or fact.
Ensure all important information is covered, but avoid repetition.
Use short, direct sentences that are easy to revise.
Make the notes structured and easy to read.Give a suitable title at the top for the note.The important headings should be bold and black.:\n\n${text}`);
    const firstLine = aiText.split("\n")[0];
    const title = firstLine.replace(/[#*:-]/g, "").trim();
    const content = aiText;
    
    const newNote = new Note({
            title,
            content,
             userId: req.user.id
            
          });
          await newNote.save();
    res.json({ result: aiText });
    
  } catch (error) {
    console.error("Gemini API error:", error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || error.message });
  }
};


export const getAiQA = async (req, res) => {
  try {
    const { text } = req.body;
    const aiText = await callGemini(`From the following text, generate important questions and answers that cover all key concepts.
Number each question as: "Question 1:", "Question 2:", etc.
After each question, write "Answer:" followed by a concise and clear explanation.
Keep answers short but informative.
Avoid unnecessary repetition and maintain logical flow.:\n\n${text}`);
    res.json({ result: aiText });
  } catch (error) {
    console.error("Gemini API error:", error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || error.message });
  }
};

export const getAiResearch = async (req,res) => {
  try{
    const {text} = req.body;
    const aiText = await callGemini(`Do a detailed, well-structured research on the topic: "${text}".  
Include:  
1. Overview  
2. Detailed Explanation  
3. Current Scenario  
4. Challenges  
5. Future Prospects  
6. Conclusion  

Keep it factual, organized, and clear with headings and bullet points where helpful.:\n\n`);
        const firstLine = aiText.split("\n")[0];
        const title = firstLine.replace(/[#*:-]/g, "").trim();
        const content = aiText;
        
        const newNote = new Note({
            title,
            content,
            userId: req.user.id
            
          });
          await newNote.save();
res.json({result: aiText})
  }catch(error){
    console.error("Gemini API error:", error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || error.message });
  }
  
};

const summarizeLocally = async (req,res) => {
  try{
    const {subject} = req.body;
    const aiText = await callGemini(`You are an expert academic examiner and question paper analyst.

Analyze the following question papers for "${subject}":
${papers}
Tasks:
1. Identify recurring topics or question styles that appeared multiple times.
2. Find new or emerging trends (topics that started appearing recently).
3. Detect high-importance units or chapters based on frequency and marks.
4. Predict the most likely 10–15 questions or concepts that may appear this year.
5. Provide reasoning for each prediction (based on observed patterns).
6. Avoid repeating old questions; instead, reformulate new likely questions.

Output format:
- Top Repeated Topics
- Emerging Trends
- Most Probable Questions for Next Exam
- Reasoning Summary
:\n\n`);
res.json({result: aiText})
  }catch(error){
    console.error("Gemini API error:", error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || error.message });
  }
  
};
