import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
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
  meterReading: {
    type: String,
    required: true
  },
  remarks: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Report = mongoose.models.Report || mongoose.model("Report", reportSchema);

export default Report;
