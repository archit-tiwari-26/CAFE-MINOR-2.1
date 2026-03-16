import express from "express";
import authenticate from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";
import { getPredictions } from "../controllers/predictionController.js";

const router = express.Router();

router.get("/", authenticate, adminOnly, getPredictions);

export default router;