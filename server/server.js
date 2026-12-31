import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import facultyRoutes from "./routes/faculty.js";
import attendanceRoutes from "./routes/attendance.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, message: "Faculty Management API is running" });
});

app.use("/api/faculty", facultyRoutes);
app.use("/api/attendance", attendanceRoutes);

app.use((req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` }));

app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: Object.values(err.errors).map(e => e.message).join(", ") });
  }
  if (err.code === 11000) return res.status(409).json({ message: "A record with this value already exists." });
  res.status(500).json({ message: "Something went wrong on the server." });
});

try {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/faculty_management");
  console.log("Connected to MongoDB");
  app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
} catch (error) {
  console.error("Could not connect to MongoDB. Check that MongoDB is running and MONGODB_URI is correct.");
  console.error(error.message);
  process.exit(1);
}
