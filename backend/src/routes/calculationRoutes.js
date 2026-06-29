import express from "express";
import {
  createCalculation,
  getCalculations,
  deleteCalculation,
  clearHistory,
} from "../controllers/calculationController.js";

import authenticateUser from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authenticateUser, createCalculation);

router.get("/", authenticateUser, getCalculations);

router.delete("/:id", authenticateUser, deleteCalculation);

router.delete("/", authenticateUser, clearHistory);

export default router;