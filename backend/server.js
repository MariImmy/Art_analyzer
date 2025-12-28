import express from "express";
import cors from "cors";
import analyze from "../api/analyze.js";
import 'dotenv/config';

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json({ limit: "10mb" }));

app.post("/api/analyze", analyze);

app.listen(3001, () => {
  console.log("Backend running on http://localhost:3001");
});
