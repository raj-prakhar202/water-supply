import express from "express";
import Feedback from "../models/Feedback.js"; // ✅ note the .js extension

const router = express.Router();

// POST: Submit feedback
router.post("/", async (req, res) => {
  try {
    const { userId, name, email, message } = req.body;
    const feedback = new Feedback({ userId, name, email, message });
    await feedback.save();
    res.status(201).json({ message: "Feedback submitted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to submit feedback" });
  }
});

// GET: Fetch all feedbacks
router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch feedback" });
  }
});

export default router; // ✅ default export for use in server.js
