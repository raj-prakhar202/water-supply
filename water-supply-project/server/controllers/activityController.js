// server/controllers/activityController.js
import Activity from "../models/Activity.js";

export const logActivity = async (userId, action) => {
  try {
    const activity = new Activity({ userId, action });
    await activity.save();
  } catch (err) {
    console.error("❌ Error logging activity:", err.message);
  }
};

export const getUserActivity = async (req, res) => {
  try {
    const userId = req.params.userId;
    const activities = await Activity.find({ userId }).sort({ timestamp: -1 });
    res.status(200).json(activities);
  } catch (err) {
    console.error("❌ Error fetching activity:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};
