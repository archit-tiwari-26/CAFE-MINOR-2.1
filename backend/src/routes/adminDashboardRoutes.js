import express from "express";
import authenticate from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";
import { getAdminDashboard } from "../controllers/adminDashboardController.js";

const router = express.Router();

router.get("/dashboard", authenticate, adminOnly, getAdminDashboard);

export default router;