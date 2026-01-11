import express from "express";
import QuestionPaper from "../mongodb/models/QuestionPaper.js";
import {callGemini} from "../controllers/noteController.js";

const router = express.Router();

router.post("/qpredict", async(req,res)=>{
    try {
        const {subject} = req.body;
        const papers = await QuestionPaper.find({subject}).sort({year:1});

        if(papers.length<3){
            return res.status(400).json({error: "Need at least 3 years of papers"});
        }
        const allQuestions = papers.map(p=> `Year ${p.year}:\n${p.questions.join("\n")}`).join("\n\n");

        const prompt = `
You are an expert examiner.

Analyze the following question papers for "${subject}":
${allQuestions}

Tasks:
1. Identify recurring question patterns.
2. Detect topics that are increasing in frequency.
3. Predict the 10–15 most probable questions or topics for the next exam.
4. Provide reasoning for each prediction.

Format output as:
- Repeated Topics
- Trending Topics
- Predicted Questions
- Reasoning Summary
    `;
    const aiResponse = await callGemini(prompt);
    res.json({prediction: aiResponse});
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Prediction failed"});
        
    }
});

export default router;