import mongoose from "mongoose";

const emergencySchema = new mongoose.Schema({
  name: String,
  contact: String,
  message: String,
  status: { type: String, default: "Pending" }
}, { timestamps: true });

export default mongoose.model("Emergency", emergencySchema);
