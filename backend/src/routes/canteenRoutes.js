import express from "express";
import authenticate from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";
import { getCanteenStatus } from "../controllers/canteenController.js";

const router = express.Router();

router.get("/status", authenticate, adminOnly, getCanteenStatus);

export default router;