import mongoose from 'mongoose';

const removeRequestSchema = new mongoose.Schema({
  userId: {
    type: String, // ✅ Changed from ObjectId to String
    required: true
  },
  name: {
    type: String,
    required: true
  },
  contact: {
    type: String,
    required: true
  },
  reason: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// ✅ Prevent OverwriteModelError
const RemoveRequest = mongoose.models.RemoveRequest || mongoose.model("RemoveRequest", removeRequestSchema);

export default RemoveRequest;
