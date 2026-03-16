import express from "express";
import authenticate from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";
import { getTopItems, getRevenue } from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/top-items", authenticate, adminOnly, getTopItems);

router.get("/revenue", authenticate, adminOnly, getRevenue);

export default router;