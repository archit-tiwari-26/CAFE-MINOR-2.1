import express from "express";

import authenticate from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

import {
  addItem,
  getItems,
  updatePrice,
  updateStock,
  deleteItem
} from "../controllers/itemController.js";

const router = express.Router();

router.post("/", authenticate, adminOnly, addItem);
router.put("/price/:id", authenticate, adminOnly, updatePrice);
router.put("/stock/:id", authenticate, adminOnly, updateStock);
router.delete("/:id", authenticate, adminOnly, deleteItem);

router.get("/", authenticate, getItems);

export default router;