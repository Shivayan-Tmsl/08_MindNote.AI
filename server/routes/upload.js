import express from "express";
import multer from "multer";
import PDFParser from "pdf2json";
import QuestionPaper from "../mongodb/models/QuestionPaper.js";
import authMiddleware from "./middleware/auth.js";

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/upload", authMiddleware, upload.single("file"), async (req, res) => {
  try {
    const { subject, year } = req.body;
    const pdfBuffer = req.file.buffer; //copies the binary data from buffer into pdfBuffer named variable
    const pdfParser = new PDFParser();

    pdfParser.on("pdfParser_dataError", (err) => {
      console.error("PDF Parse Error:", err.parserError);
      res.status(500).json({ error: "Failed to parse PDF!" })
    })

    pdfParser.on("pdfParser_dataReady", async (pdfData) => {
      const text = pdfParser.getRawTextContent();
      const questions = text
        .split(/\n\d+[\).]/)
        .filter((q) => q.trim() !== "");

      const newPaper = new QuestionPaper({
        year,
        subject,
        questions,
        userId: req.user.id
      });
      await newPaper.save();
      res.json({ message: "Paper uploaded and saved successfully!" });

    })

    pdfParser.parseBuffer(pdfBuffer);//The parser loads the binary content and converts it to structured text/data

  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ error: "Upload failed!" });
  }
});

export default router;
