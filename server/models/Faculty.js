import mongoose from "mongoose";

const facultySchema = new mongoose.Schema({
  name: { type: String, required: [true, "Name is required"], trim: true, minlength: 2, maxlength: 80 },
  email: { type: String, required: [true, "Email is required"], trim: true, lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"], unique: true },
  department: { type: String, required: [true, "Department is required"], trim: true, maxlength: 60 },
  phone: { type: String, trim: true, default: "", match: [/^[0-9+\-\s()]*$/, "Enter a valid phone number"] },
  designation: { type: String, trim: true, default: "Faculty", maxlength: 60 }
}, { timestamps: true });

export default mongoose.model("Faculty", facultySchema);
