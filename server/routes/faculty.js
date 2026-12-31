import { Router } from "express";
import mongoose from "mongoose";
import Faculty from "../models/Faculty.js";
import Attendance from "../models/Attendance.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const search = String(req.query.search || "").trim();
    const filter = search ? { $or: ["name", "email", "department"].map(field => ({ [field]: { $regex: search, $options: "i" } })) } : {};
    const faculty = await Faculty.find(filter).sort({ createdAt: -1 });
    res.json(faculty);
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, email, department, phone, designation } = req.body;
    const faculty = await Faculty.create({ name, email, department, phone, designation });
    res.status(201).json(faculty);
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid faculty ID." });
    const faculty = await Faculty.findById(req.params.id);
    if (!faculty) return res.status(404).json({ message: "Faculty member not found." });
    res.json(faculty);
  } catch (error) { next(error); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid faculty ID." });
    const { name, email, department, phone, designation } = req.body;
    const faculty = await Faculty.findByIdAndUpdate(
      req.params.id, { name, email, department, phone, designation },
      { new: true, runValidators: true }
    );
    if (!faculty) return res.status(404).json({ message: "Faculty member not found." });
    res.json(faculty);
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid faculty ID." });
    const faculty = await Faculty.findByIdAndDelete(req.params.id);
    if (!faculty) return res.status(404).json({ message: "Faculty member not found." });
    await Attendance.deleteMany({ faculty: faculty._id });
    res.json({ message: "Faculty member and related attendance deleted." });
  } catch (error) { next(error); }
});

export default router;
