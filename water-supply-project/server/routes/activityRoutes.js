// routes/activityRoutes.js
import express from 'express';
import Activity from '../models/Activity.js';

const router = express.Router();

// ✅ POST: Log a new activity
router.post('/log', async (req, res) => {
  try {
    const { userId, action } = req.body;
    if (!userId || !action) {
      return res.status(400).json({ message: "Missing userId or action" });
    }

    const newActivity = new Activity({ userId, action });
    await newActivity.save();
    res.status(201).json({ message: "✅ Activity logged", activity: newActivity });
  } catch (error) {
    console.error("❌ Error logging activity:", error.message);
    res.status(500).json({ message: "Server error while logging activity" });
  }
});

// ✅ GET: Get all activities of a user by userId
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const activities = await Activity.find({ userId }).sort({ timestamp: -1 });
    res.status(200).json(activities);
  } catch (error) {
    console.error('❌ Error fetching activities:', error.message);
    res.status(500).json({ message: 'Server error while fetching activities' });
  }
});

export default router;
