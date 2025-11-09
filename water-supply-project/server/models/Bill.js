import mongoose from 'mongoose';

const billSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact: { type: String, required: true },
  month: { type: String, required: true },
  consumption: { type: Number, required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' }, // ✅ new
  date: { type: Date, default: Date.now }
});

const Bill = mongoose.models.Bill || mongoose.model('Bill', billSchema);
export default Bill;
