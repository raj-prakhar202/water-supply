import Meter from "../models/Meter.js";

export const addMeter = async (req, res) => {
  try {
    const { meterId, location, userId } = req.body;

    const meterExists = await Meter.findOne({ meterId });
    if (meterExists)
      return res.status(400).json({ message: "Meter already exists" });

    const meter = await Meter.create({ meterId, location, userId });
    res.status(201).json(meter);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMeters = async (req, res) => {
  try {
    const meters = await Meter.find().populate("userId", "name email");
    res.json(meters);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
