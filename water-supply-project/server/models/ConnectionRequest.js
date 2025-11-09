import mongoose from "mongoose";

const connectionRequestSchema = new mongoose.Schema({
  userId: {
    type: String, // ✅ Changed from ObjectId to String
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  contact: {
    type: String,
    required: true,
  },
  purpose: {
    type: String,
    required: true,
  },
  message: {
    type: String,
  },
  status: {
    type: String,
    default: "Pending",
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

// ✅ Prevent OverwriteModelError in dev
const ConnectionRequest = mongoose.models.ConnectionRequest || mongoose.model("ConnectionRequest", connectionRequestSchema);

export default ConnectionRequest;
