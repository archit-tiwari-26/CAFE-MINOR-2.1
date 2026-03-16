import express from "express";
import authenticate from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

import {
  getTopItems,
  getRevenue,
  getOrdersPerDay
} from "../controllers/adminAnalyticsController.js";

const router = express.Router();

router.get("/top-items", authenticate, adminOnly, getTopItems);

router.get("/revenue", authenticate, adminOnly, getRevenue);

router.get("/orders-per-day", authenticate, adminOnly, getOrdersPerDay);

export default router;