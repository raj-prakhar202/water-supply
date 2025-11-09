import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";

// Import all routes
import authRoutes from "./routes/auth.js";
import meterRoutes from "./routes/consumption.js";
import consumptionRoutes from "./routes/consumption.js";
import adminRoutes from "./routes/admin.js";
import reportRoutes from "./routes/reportRoutes.js";
import connectionRequestRoutes from "./routes/connectionRequest.js";
import activityRoutes from "./routes/activityRoutes.js";
import removeConnectionRoutes from "./routes/removeConnection.js";
import userActivityRoute from "./routes/userActivity.js";
import billRoutes from "./routes/billRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import openaiRoute from "./routes/openaiRoute.js";
import emergencyRoutes from "./routes/emergencyRoutes.js";

dotenv.config();

if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI is missing in .env file");
  process.exit(1);
}

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: "*" } });

// Attach io instance so routes can access it
app.set("io", io);

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/meters", meterRoutes);
app.use("/api/consumption", consumptionRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/water-report", reportRoutes);
app.use("/api/connection-request", connectionRequestRoutes);
app.use("/api/activity", activityRoutes);
app.use("/api/remove-connection", removeConnectionRoutes);
app.use("/api/user-activity", userActivityRoute);
app.use("/api/bills", billRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/openai", openaiRoute);
app.use("/api/emergency", emergencyRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.stack);
  res.status(500).json({ message: "Something went wrong", error: err.message });
});

// Socket.io connection
io.on("connection", (socket) => {
  console.log(`🔌 New client connected: ${socket.id}`);
  
  // Optional: Listen for manual emergency events (not required now)
  socket.on("disconnect", () => console.log(`❌ Client disconnected: ${socket.id}`));
});

// MongoDB connection + server start
mongoose.connect(process.env.MONGO_URI)
  .then(() => httpServer.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`)))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));
