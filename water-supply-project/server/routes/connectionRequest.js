import express from 'express';
import ConnectionRequest from '../models/ConnectionRequest.js';
import { logActivity } from '../controllers/activityController.js';

const router = express.Router();

// ✅ Submit new connection request
router.post('/', async (req, res) => {
  try {
    const { name, address, contact, purpose, message, userId } = req.body;

    if (!name || !address || !contact || !purpose || !userId) {
      return res.status(400).json({ error: '❌ Missing required fields including userId.' });
    }

    const newRequest = new ConnectionRequest({ name, address, contact, purpose, message, userId });
    const saved = await newRequest.save();

    await logActivity(userId, "🔌 You submitted a new connection request");

    res.status(200).json({ message: '✅ Request submitted successfully.' });
  } catch (err) {
    console.error("❌ Error saving request:", err.message);
    res.status(500).json({ error: '❌ Server error while saving request.' });
  }
});

// ✅ Fetch all connection requests
router.get('/', async (req, res) => {
  try {
    const data = await ConnectionRequest.find().sort({ date: -1 });
    res.status(200).json(data);
  } catch (err) {
    console.error("❌ Error fetching requests:", err.message);
    res.status(500).json({ error: '❌ Server error while fetching requests.' });
  }
});

// ✅ Update request status (Approve/Reject)
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ error: '❌ Invalid status value' });
    }

    const updated = await ConnectionRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: '❌ Request not found' });

    res.status(200).json({ message: '✅ Status updated', request: updated });
  } catch (err) {
    console.error("❌ Error updating status:", err.message);
    res.status(500).json({ error: '❌ Server error while updating request' });
  }
});

// ✅ Delete connection request
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await ConnectionRequest.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: '❌ Request not found' });

    res.status(200).json({ message: '🗑️ Request deleted', deleted });
  } catch (err) {
    console.error("❌ Error deleting request:", err.message);
    res.status(500).json({ error: '❌ Server error while deleting request' });
  }
});

export default router;
