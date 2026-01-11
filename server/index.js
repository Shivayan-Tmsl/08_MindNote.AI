//index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./mongodb/connect.js";
import noteRoutes from "./routes/noteRoutes.js";
import uploadRoute from "./routes/upload.js";
import qpredictRoute from "./routes/qpredict.js"
import audio2noteRoute from "./routes/audio2note.js";
import uploadPDFRoute from "./routes/uploadPDF.js";
import authRoutes from "./routes/auth.js";


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cors());

app.use("/api", noteRoutes);
app.use("/api", uploadRoute);
app.use("/api", qpredictRoute);
app.use("/api", audio2noteRoute);
app.use("/api", uploadPDFRoute);
app.use("/api",authRoutes);


app.get("/", (req, res) => res.send("AI Notes App Running"));

connectDB(process.env.MONGODB_URL);
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
