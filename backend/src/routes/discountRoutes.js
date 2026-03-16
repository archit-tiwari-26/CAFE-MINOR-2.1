import express from "express";
import authenticate from "../middleware/authMiddleware.js";

import {
  getDiscounts,
  updateDiscountSettings,
  applyDiscountNow
} from "../controllers/discountController.js";

const router = express.Router();

router.get("/", authenticate, getDiscounts);

router.put("/", authenticate, updateDiscountSettings);

router.post("/apply-now", authenticate, applyDiscountNow);

export default router;