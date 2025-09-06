import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { router as booksRouter } from "./routes/books.js";
import { spawn } from "child_process";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/book_explorer";
const REFRESH_TOKEN = process.env.REFRESH_TOKEN || "changeme";

// DB connect
mongoose.connect(MONGODB_URI).then(() => {
  console.log("MongoDB connected");
}).catch((err) => {
  console.error("MongoDB connection error:", err);
  process.exit(1);
});

// Routes
app.use("/api/books", booksRouter);

app.post("/api/refresh", (req, res) => {
  const token = req.headers["x-refresh-token"];
  if (token !== REFRESH_TOKEN) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  // spawn scraper
  const scraperPath = path.resolve(__dirname, "../../scraper/scraper.js");
  const proc = spawn(process.execPath, [scraperPath], {
    stdio: "inherit",
    env: process.env
  });
  proc.on("close", (code) => {
    console.log("Scraper finished with code", code);
  });
  res.json({ status: "Scraper triggered" });
});

// Health
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
