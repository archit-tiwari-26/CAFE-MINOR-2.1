import express from "express";
import authenticate from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

import { 
  createOrder,
  getOrderHistory,
  getAllOrders,
  updateOrderStatus,
  getActiveOrders,
  getOrderDetails
} from "../controllers/orderController.js";

const router = express.Router();

/* ===============================
   STUDENT ROUTES
================================ */

// Place order
router.post("/", authenticate, createOrder);

// Student order history
router.get("/history", authenticate, getOrderHistory);


/* ===============================
   ADMIN ROUTES
================================ */

// View all orders
router.get("/admin", authenticate, adminOnly, getAllOrders);

// Active orders
router.get("/active", authenticate, adminOnly, getActiveOrders);

// Update order status
router.patch("/:id/status", authenticate, adminOnly, updateOrderStatus);


/* ===============================
   ORDER DETAILS (KEEP LAST)
================================ */

router.get("/:id", authenticate, getOrderDetails);

export default router;