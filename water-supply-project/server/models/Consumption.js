import mongoose from "mongoose";

const consumptionSchema = new mongoose.Schema(
  {
    meterId: { type: mongoose.Schema.Types.ObjectId, ref: "Meter", required: true },
    date: { type: Date, required: true },
    consumptionInLiters: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Consumption", consumptionSchema);
