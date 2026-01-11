//audio2note route
import express from "express";
import multer from "multer";
import fs from "fs";
import axios from "axios";
import FormData from "form-data";
import path from "path";
import dotenv from "dotenv";
import { callGemini } from "../controllers/noteController.js";
import AudioNote from "../mongodb/models/AudioNote.js";
import Note from "../mongodb/models/note.js";
import authMiddleware from "./middleware/auth.js";

const router = express.Router();
dotenv.config()

const storage = multer.diskStorage({
    destination : (req,file,cb) => cb(null,"uploads/"),
    filename: (req,file,cb) => cb(null, Date.now() + path.extname(file.originalname)),

});

const upload = multer({storage});

const HF_API_KEY = process.env.HF_API_KEY;
const HF_MODEL_URL = "https://router.huggingface.co/hf-inference/models/openai/whisper-large-v3-turbo";

async function transcribeAudioHuggingFace(filePath,mimetype){
   const audioBuffer = fs.readFileSync(filePath);
   

    const response = await axios.post(HF_MODEL_URL, audioBuffer,{
        headers: {
            
            "Authorization": `Bearer ${HF_API_KEY}`,
            "Content-Type": mimetype,
            "Accept": "application/json",
            
        },
        responseType: "json"
    });
    return response.data.text || response.data;

}



router.post("/audio2note", upload.single("audio"), authMiddleware, async(req,res)=>{
    try {
        const filePath = req.file.path;
        const mimetype = req.file.mimetype; 
       
        const lectureText = await transcribeAudioHuggingFace(filePath,mimetype);
        const prompt = `Convert the following lecture text into detailed, well-structured, concise notes. Use headings, bullet points, and highlight key concepts. Lecture text: ${lectureText}`;
        const notes = await callGemini(prompt);
        const firstLine = notes.split("\n")[0];
        const title = firstLine.replace(/[#*:-]/g, "").trim();
        const content = notes;
        
        const newNote = new Note({
            title,
            content,
            userId: req.user.id
            
          });
          await newNote.save();
        res.json({message: "Success",transcript: lectureText, notes: notes});
        
        fs.unlinkSync(filePath);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Processing failed"});
        
    }
})





export default router;

 