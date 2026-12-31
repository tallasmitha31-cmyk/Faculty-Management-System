import { Router } from "express";
import mongoose from "mongoose";
import Attendance from "../models/Attendance.js";
import Faculty from "../models/Faculty.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const date = String(req.query.date || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return res.status(400).json({ message: "Provide date as YYYY-MM-DD." });
    const records = await Attendance.find({ date }).populate("faculty", "name department email");
    res.json(records);
  } catch (error) { next(error); }
});

router.put("/", async (req, res, next) => {
  try {
    const { facultyId, date, status } = req.body;
    if (!mongoose.isValidObjectId(facultyId)) return res.status(400).json({ message: "Choose a valid faculty member." });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || ""))) return res.status(400).json({ message: "Date must be YYYY-MM-DD." });
    if (!["Present", "Absent", "Leave"].includes(status)) return res.status(400).json({ message: "Choose Present, Absent or Leave." });
    const exists = await Faculty.exists({ _id: facultyId });
    if (!exists) return res.status(404).json({ message: "Faculty member not found." });
    const record = await Attendance.findOneAndUpdate(
      { faculty: facultyId, date }, { status }, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).populate("faculty", "name department email");
    res.json(record);
  } catch (error) { next(error); }
});

export default router;
