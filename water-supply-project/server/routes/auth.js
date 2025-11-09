// server/routes/authRoutes.js
import express from "express";
import { registerUser, loginUser, forgotPassword } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// ✅ Naya route for forgot password
router.post("/forgot-password", forgotPassword);

export default router;
