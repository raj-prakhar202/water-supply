import express from "express";
const router = express.Router();

router.get("/ping", (req, res) => {
  res.status(200).json({ message: "pong from Prakhar's server 🚀" });
});

export default router;
