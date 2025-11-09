import Bill from '../models/Bill.js';
import { calculateBillAmount } from '../utils/billHelper.js';

// POST /api/bills/submit
export const submitBill = async (req, res) => {
  try {
    const { name, contact, month, consumption } = req.body;

    if (!name || !contact || !month || !consumption) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const amount = calculateBillAmount(consumption);

    const bill = new Bill({
      name,
      contact,
      month,
      consumption,
      amount
    });

    await bill.save();
    res.status(200).json({ message: '✅ Bill submitted successfully', bill });

  } catch (err) {
    console.error("❌ Error in submitBill:", err.message);
    res.status(500).json({ message: '❌ Server error while submitting bill' });
  }
};

// GET /api/bills/all
export const getAllBills = async (req, res) => {
  try {
    const bills = await Bill.find().sort({ date: -1 });
    res.status(200).json(bills);
  } catch (err) {
    console.error("❌ Error in getAllBills:", err.message);
    res.status(500).json({ message: '❌ Server error while fetching bills' });
  }
};

// PUT /api/bills/update/:id
export const updateBillStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Pending', 'Completed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const bill = await Bill.findByIdAndUpdate(id, { status }, { new: true });
    if (!bill) return res.status(404).json({ message: 'Bill not found' });

    res.status(200).json({ message: `✅ Bill status updated to ${status}`, bill });

  } catch (err) {
    console.error("❌ Error in updateBillStatus:", err.message);
    res.status(500).json({ message: '❌ Server error while updating bill status' });
  }
};

// DELETE /api/bills/delete/:id
export const deleteBill = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBill = await Bill.findByIdAndDelete(id);

    if (!deletedBill) return res.status(404).json({ message: 'Bill not found' });

    res.status(200).json({ message: '✅ Bill deleted successfully' });

  } catch (err) {
    console.error("❌ Error in deleteBill:", err.message);
    res.status(500).json({ message: '❌ Server error while deleting bill' });
  }
};
