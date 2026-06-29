import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import calculationRoutes from "./routes/calculationRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Calculator API Running...",
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/calculations", calculationRoutes);

// 404 Route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

export default app;