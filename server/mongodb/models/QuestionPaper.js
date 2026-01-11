import mongoose from "mongoose";

const QuestionPaperSchema = new mongoose.Schema({
  year: Number,
  subject: String,
  questions: [String],
  uploadedAt: { type: Date, default: Date.now },
  userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
  
    },
});

export default mongoose.model("QuestionPaper", QuestionPaperSchema);