import express from "express";
import multer from "multer";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import { callGemini } from "../controllers/noteController.js";
import Note from "../mongodb/models/note.js";
import authMiddleware from "./middleware/auth.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/uploadPDF", authMiddleware, upload.single("file"), async (req, res) => {
  try {
    // Convert Buffer → Uint8Array
    const uint8Array = new Uint8Array(req.file.buffer);

    // Load PDF
    const loadingTask = pdfjsLib.getDocument({ data: uint8Array });
    const pdfDoc = await loadingTask.promise;

    let fullText = "";

    // Extract text page by page
    for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
      const page = await pdfDoc.getPage(pageNum);
      const content = await page.getTextContent();

      const pageText = content.items.map(item => item.str).join(" ");
      fullText += pageText + "\n\n";
    }

    console.log("Extracted PDF Text: ", fullText);

    if (!fullText.trim()) {
      return res.status(400).json({
        error: "PDF text extraction failed – PDF may be scanned or image-based.",
      });
    }

    const prompt = `Convert the following into detailed, clear, structured notes:\n\n${fullText}`;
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

    res.json({ note: notes });

  } catch (err) {
    console.error("PDF error:", err);
    res.status(500).json({ error: "Failed to process PDF" });
  }
});

export default router;



