import express from "express";
import mongoose from "mongoose";
import Report from "../models/Report.js";
import ConnectionRequest from "../models/ConnectionRequest.js";
import RemoveRequest from "../models/RemoveRequest.js";

const router = express.Router();

router.get("/:userId", async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.params.userId);

    const reports = await Report.find({ userId });
    const connectionRequests = await ConnectionRequest.find({ userId });
    const removalRequests = await RemoveRequest.find({ userId });

    res.status(200).json({
      reports,
      connectionRequests,
      removalRequests,
    });
  } catch (error) {
    console.error("❌ Error fetching user activity:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;
