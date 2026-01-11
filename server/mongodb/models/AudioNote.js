import mongoose from "mongoose";

const AudioNoteSchema = new mongoose.Schema({
    subject: {type: String, required: true},
    transcription: {type: String},
    notes: {type: String},
    uploadedAt: {type: Date, default: Date.now},
})

export default mongoose.model("AudioNote",AudioNoteSchema);