//noteRoutes.js
import express from "express";
import {getAiSummary, getAiNotes, getAiQA, getAiResearch} from "../controllers/noteController.js";
import Note from "../mongodb/models/note.js";
import authMiddleware from "./middleware/auth.js";

const router = express.Router();

router.post("/summary",getAiSummary);
router.post("/ai-notes",getAiNotes);
router.post("/qa", getAiQA);
router.post("/research",authMiddleware,getAiResearch);

router.get("/notes", authMiddleware, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.id });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

router.get("/notes/:id",async(req,res) =>{
    const note = await Note.findById(req.params.id);
    res.json(note);
})




export default router;

