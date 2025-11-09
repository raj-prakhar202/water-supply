import mongoose from "mongoose";

const meterSchema = new mongoose.Schema(
  {
    meterId: { type: String, required: true, unique: true },
    location: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Meter", meterSchema);
