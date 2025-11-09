import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  userId: {
    type: String, 
    required: true
  },
  action: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });  // ✅ yeh add karo

const Activity = mongoose.models.Activity || mongoose.model("Activity", activitySchema);

export default Activity;
