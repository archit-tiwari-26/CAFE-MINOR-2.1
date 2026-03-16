import pool from "../config/db.js";
import redis from "../config/redis.js";
import { io } from "../server.js";
import { addAnalyticsEvent } from "../services/analyticsQueue.js";

/* ===============================
   CREATE ORDER
================================ */

export const createOrder = async (req, res) => {

  const client = await pool.connect();

  try {

    const { items } = req.body;
    const userId = req.user.id;

    /* -------------------------------
       1️⃣ Congestion Control
    -------------------------------- */

    const settingsResult = await pool.query(
      `SELECT max_orders, time_window_minutes
       FROM congestion_settings
       LIMIT 1`
    );

    const settings = settingsResult.rows[0];

    const maxOrders = settings.max_orders;
    const windowMinutes = settings.time_window_minutes;

    const orderCountResult = await pool.query(
      `SELECT COUNT(*)
       FROM orders
       WHERE created_at > NOW() - INTERVAL '${windowMinutes} minutes'`
    );

    const recentOrders = parseInt(orderCountResult.rows[0].count);

    if (recentOrders >= maxOrders) {
      return res.status(429).json({
        message: "Too many orders currently. Please try again in a few minutes."
      });
    }

    await client.query("BEGIN");

    let totalPrice = 0;

    /* -------------------------------
       2️⃣ Generate Pickup Token
    -------------------------------- */

    const tokenResult = await client.query(
      `SELECT COALESCE(MAX(pickup_token),1000) + 1 AS token FROM orders`
    );

    const token = tokenResult.rows[0].token;

    /* -------------------------------
       3️⃣ Create Order
    -------------------------------- */

    const orderResult = await client.query(
      `INSERT INTO orders (user_id, pickup_token, status)
       VALUES ($1,$2,'pending')
       RETURNING id`,
      [userId, token]
    );

    const orderId = orderResult.rows[0].id;

    /* -------------------------------
       4️⃣ Process Order Items
    -------------------------------- */

    for (const item of items) {

      const { item_id, quantity } = item;

      /* -------------------------------
         Atomic Stock Update
      -------------------------------- */

      const updatedItem = await client.query(
        `UPDATE items
         SET current_stock = current_stock - $1
         WHERE id = $2
         AND current_stock >= $1
         RETURNING id, name, price, current_stock`,
        [quantity, item_id]
      );

      if (updatedItem.rows.length === 0) {
        throw new Error(`Item ${item_id} is out of stock`);
      }

      const dbItem = updatedItem.rows[0];

      const itemTotal = dbItem.price * quantity;
      totalPrice += itemTotal;

      /* -------------------------------
         Insert Order Item
      -------------------------------- */

      await client.query(
        `INSERT INTO order_items (order_id, item_id, quantity)
         VALUES ($1,$2,$3)`,
        [orderId, item_id, quantity]
      );

      /* -------------------------------
         Analytics Queue
      -------------------------------- */

      addAnalyticsEvent({
        item_id,
        quantity,
        timestamp: new Date()
      });

      /* -------------------------------
         Real-time Updates
      -------------------------------- */

      io.emit("stockUpdated", dbItem);

      if (dbItem.current_stock === 0) {
        io.emit("itemSoldOut", dbItem);
      }

    }

    await client.query("COMMIT");

    /* -------------------------------
       Clear Redis Menu Cache
    -------------------------------- */

    await redis.del("menu");

    /* -------------------------------
       Notify Admin Token Screen
    -------------------------------- */

    io.emit("newOrderToken", {
      order_id: orderId,
      token: token
    });

    res.json({
      message: "Order placed successfully",
      order_id: orderId,
      pickup_token: token,
      total_price: totalPrice
    });

  } catch (err) {

    await client.query("ROLLBACK");

    res.status(400).json({
      error: err.message
    });

  } finally {

    client.release();

  }

};


/* ===============================
   STUDENT ORDER HISTORY
================================ */
/* ===============================
   STUDENT ORDER HISTORY
================================ */

export const getOrderHistory = async (req, res) => {

  try {

    const userId = req.user.id;

    const ordersResult = await pool.query(
      `SELECT id, pickup_token, status, created_at
       FROM orders
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    const orders = [];

    for (const order of ordersResult.rows) {

      const itemsResult = await pool.query(
        `SELECT 
            i.id,
            i.name,
            i.price,
            oi.quantity
         FROM order_items oi
         JOIN items i ON oi.item_id = i.id
         WHERE oi.order_id = $1`,
        [order.id]
      );

      let totalPrice = 0;

      for (const item of itemsResult.rows) {
        totalPrice += item.price * item.quantity;
      }

      orders.push({
        ...order,
        items: itemsResult.rows,
        total_price: totalPrice
      });

    }

    res.json(orders);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};


/* ===============================
   ADMIN - GET ALL ORDERS
================================ */

export const getAllOrders = async (req, res) => {

  try {

    const orders = await pool.query(
      `SELECT id, pickup_token, status, created_at
       FROM orders
       ORDER BY created_at DESC`
    );

    res.json(orders.rows);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};


/* ===============================
   ADMIN - UPDATE ORDER STATUS
================================ */

export const updateOrderStatus = async (req, res) => {

  try {

    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ["pending", "collected"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        error: "Invalid order status"
      });
    }

    const result = await pool.query(
      `UPDATE orders
       SET status = $1
       WHERE id = $2
       RETURNING *`,
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Order not found"
      });
    }

    const order = result.rows[0];

    io.emit("orderStatusUpdated", order);

    res.json(order);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};


/* ===============================
   ACTIVE ORDERS
================================ */

export const getActiveOrders = async (req, res) => {

  try {

    const orders = await pool.query(
      `SELECT id, pickup_token, status, created_at
       FROM orders
       WHERE status = 'pending'
       ORDER BY created_at`
    );

    res.json(orders.rows);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};


/* ===============================
   ORDER DETAILS
================================ */

export const getOrderDetails = async (req, res) => {

  try {

    const { id } = req.params;

    const order = await pool.query(
      `SELECT id, pickup_token, status, created_at
       FROM orders
       WHERE id=$1`,
      [id]
    );

    if (order.rows.length === 0) {
      return res.status(404).json({
        error: "Order not found"
      });
    }

    const items = await pool.query(
      `SELECT i.id, i.name, i.price, oi.quantity
       FROM order_items oi
       JOIN items i ON oi.item_id = i.id
       WHERE oi.order_id=$1`,
      [id]
    );

    res.json({
      order: order.rows[0],
      items: items.rows
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};