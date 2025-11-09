import express from 'express';
import Report from '../models/Report.js';
import { logActivity } from '../controllers/activityController.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, contact, meterReading, remarks, userId } = req.body;

    if (!name || !contact || !meterReading || !userId) {
      return res.status(400).json({ error: '❌ All required fields including userId must be filled.' });
    }

    const report = new Report({ name, contact, meterReading, remarks, userId });
    await report.save();

    await logActivity(userId, "📊 You submitted a water usage report");

    res.status(200).json({ message: '✅ Report submitted successfully.' });
  } catch (err) {
    console.error('❌ Error saving report:', err.message);
    res.status(500).json({ error: '❌ Server error while submitting report.' });
  }
});

router.get('/', async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.status(200).json(reports);
  } catch (err) {
    console.error('❌ Error fetching reports:', err.message);
    res.status(500).json({ error: '❌ Server error while fetching reports.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Report.findByIdAndDelete(id);
    res.status(200).json({ message: '✅ Report deleted successfully.' });
  } catch (err) {
    console.error('❌ Error deleting report:', err.message);
    res.status(500).json({ error: '❌ Server error while deleting report.' });
  }
});

export default router;
