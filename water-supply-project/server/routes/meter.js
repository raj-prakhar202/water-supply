import express from "express";
import { addMeter, getMeters } from "../controllers/meterController.js";

const router = express.Router();

router.post("/", addMeter);
router.get("/", getMeters);

export default router;
