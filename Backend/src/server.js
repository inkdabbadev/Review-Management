import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import branchRoutes from "./routes/branch.routes.js";
import reviewRoutes from "./routes/review.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// 🔥 OPEN CORS (NO RESTRICTIONS)
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

// 🔥 Handle preflight requests


// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend running successfully 🚀",
  });
});

// Routes
app.use("/api/branches", branchRoutes);
app.use("/api/reviews", reviewRoutes);

// DB + Server start
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

startServer();
