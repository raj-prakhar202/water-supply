import express from "express";
import EmergencyRequest from "../models/EmergencyRequest.js"; // Mongo model
import { io } from "../server.js"; // Socket.io instance

const router = express.Router();

// POST /api/emergency
router.post("/", async (req, res) => {
  try {
    const { userId, name, contact, issue } = req.body;
    const newRequest = await EmergencyRequest.create({ userId, name, contact, issue, timestamp: new Date() });

    // Emit to admin in realtime
    io.emit("new-emergency", newRequest);

    res.status(201).json({ message: "Emergency request sent successfully", request: newRequest });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to send emergency request" });
  }
});

export default router;
