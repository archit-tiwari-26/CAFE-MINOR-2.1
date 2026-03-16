import pool from "../config/db.js";

export const getCanteenStatus = async (req, res) => {

  try {

    const settings = await pool.query(
      `SELECT max_orders, time_window_minutes
       FROM congestion_settings
       LIMIT 1`
    );

    const maxOrders = settings.rows[0].max_orders;
    const windowMinutes = settings.rows[0].time_window_minutes;

    const orderCount = await pool.query(
      `SELECT COUNT(*)
       FROM orders
       WHERE created_at > NOW() - INTERVAL '${windowMinutes} minutes'`
    );

    const recentOrders = parseInt(orderCount.rows[0].count);

    res.json({
      recent_orders: recentOrders,
      max_orders: maxOrders,
      ordering_allowed: recentOrders < maxOrders
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};