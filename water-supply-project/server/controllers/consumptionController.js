import Consumption from "../models/Consumption.js";

export const addConsumption = async (req, res) => {
  try {
    const { meterId, date, consumptionInLiters } = req.body;
    const data = await Consumption.create({ meterId, date, consumptionInLiters });
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getConsumptionByMeter = async (req, res) => {
  try {
    const { meterId } = req.params;
    const readings = await Consumption.find({ meterId }).sort({ date: 1 });
    res.json(readings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
