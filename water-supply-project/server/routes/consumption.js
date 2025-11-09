import express from "express";
import { addConsumption, getConsumptionByMeter } from "../controllers/consumptionController.js";

const router = express.Router();

router.post("/", addConsumption);
router.get("/:meterId", getConsumptionByMeter);

export default router;
