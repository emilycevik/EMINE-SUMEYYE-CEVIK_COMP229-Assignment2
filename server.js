// server.js
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import projectRoutes from "./backend/routes/projectRoutes.js";
import contactRoutes from "./backend/routes/contactRoutes.js";
import qualificationRoutes from "./backend/routes/qualificationRoutes.js";
import userRoutes from "./backend/routes/userRoutes.js";

dotenv.config();

// Initialize app
const app = express();

// Middleware
app.use(express.json());

// Register routes
app.use("/api/projects", projectRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/qualifications", qualificationRoutes);
app.use("/api/users", userRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("✔️ Portfolio Backend Server is running. Visit /api to explore.");
});

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
