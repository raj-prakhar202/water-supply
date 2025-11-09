import express from "express";
import Emergency from "../models/Emergency.js";
const router = express.Router();

// ✅ GET all emergencies
router.get("/", async (req, res) => {
  try {
    const emergencies = await Emergency.find().sort({ createdAt: -1 });
    res.json(emergencies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ POST emergency
router.post("/", async (req, res) => {
  try {
    const { name, contact, location, message } = req.body;

    const newEmergency = await Emergency.create({ name, contact, location, message });

    // Emit to all admins via socket.io
    const io = req.app.get("io");
    io.emit("new-emergency", newEmergency);

    res.status(201).json(newEmergency);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ UPDATE emergency status (mark as handled)
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Emergency.findByIdAndUpdate(
      req.params.id,
      { status: status || "Handled" },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Emergency not found" });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ DELETE emergency
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Emergency.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Emergency not found" });
    res.json({ message: "Emergency deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


export default router;
