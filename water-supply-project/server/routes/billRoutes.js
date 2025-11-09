import express from 'express';
import Bill from '../models/Bill.js';
import { logActivity } from '../controllers/activityController.js';
import { calculateBillAmount } from '../utils/billHelper.js';

const router = express.Router();

// ✅ Save a new bill
router.post('/', async (req, res) => {
  try {
    const { name, contact, month, consumption, userId } = req.body;

    if (!name || !contact || !month || !consumption || !userId) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const amount = calculateBillAmount(consumption);
    const newBill = new Bill({ name, contact, month, consumption, amount });

    await newBill.save();
    await logActivity(userId, `💸 Generated monthly bill for ${month}`);

    res.status(201).json({ message: "✅ Bill saved", bill: newBill });
  } catch (err) {
    console.error("❌ Error saving bill:", err.message);
    res.status(500).json({ message: "Server error while saving bill" });
  }
});

// ✅ Fetch all bills
router.get('/', async (req, res) => {
  try {
    const bills = await Bill.find().sort({ date: -1 });
    res.status(200).json(bills);
  } catch (err) {
    console.error("❌ Error fetching bills:", err.message);
    res.status(500).json({ message: "Server error while fetching bills" });
  }
});

// ✅ Update bill status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Pending', 'Completed'].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const updated = await Bill.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Bill not found" });

    res.status(200).json(updated);
  } catch (err) {
    console.error("❌ Error updating bill status:", err.message);
    res.status(500).json({ message: "Server error while updating status" });
  }
});

// ✅ Delete bill
router.delete('/:id', async (req, res) => {
  try {
    const deletedBill = await Bill.findByIdAndDelete(req.params.id);
    if (!deletedBill) {
      return res.status(404).json({ message: "Bill not found" });
    }
    res.status(200).json({ message: "✅ Bill deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting bill:", err.message);
    res.status(500).json({ message: "Server error while deleting bill" });
  }
});

export default router;
