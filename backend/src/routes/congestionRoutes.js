import express from "express";

import authenticate from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

import {
  getCongestionSettings,
  updateCongestionSettings
} from "../controllers/congestionController.js";

const router = express.Router();


router.get(
  "/",
  authenticate,
  adminOnly,
  getCongestionSettings
);

router.put(
  "/",
  authenticate,
  adminOnly,
  updateCongestionSettings
);

export default router;