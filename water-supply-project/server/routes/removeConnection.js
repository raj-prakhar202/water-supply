import express from 'express';
import RemoveRequest from '../models/RemoveRequest.js';
import { logActivity } from '../controllers/activityController.js';

const router = express.Router();

// ✅ POST /api/remove-connection
router.post('/', async (req, res) => {
  try {
    const { name, contact, reason, userId } = req.body;

    if (!name || !contact || !reason || !userId) {
      return res.status(400).json({ message: "❌ All fields including userId are required" });
    }

    const newRequest = new RemoveRequest({ name, contact, reason, userId });
    await newRequest.save();

    // ✅ Now this will work — newRequest is defined
    await logActivity(userId, "🗑️ You submitted a removal request");

    res.status(201).json({ message: "✅ Removal request submitted successfully" });
  } catch (error) {
    console.error("❌ Error in POST /remove-connection:", error);
    res.status(500).json({ message: "❌ Server error", error: error.message });
  }
});

// ✅ GET /api/remove-connection
router.get('/', async (req, res) => {
  try {
    const allRequests = await RemoveRequest.find().sort({ date: -1 });
    res.status(200).json(allRequests);
  } catch (error) {
    console.error("❌ Error in GET /remove-connection:", error);
    res.status(500).json({ message: "❌ Failed to fetch removal requests", error: error.message });
  }
});

// ✅ DELETE /api/remove-connection/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await RemoveRequest.findByIdAndDelete(id);
    res.status(200).json({ message: "✅ Removal request deleted" });
  } catch (error) {
    console.error("❌ Error deleting removal request:", error);
    res.status(500).json({ message: "❌ Server error", error: error.message });
  }
});

export default router;
