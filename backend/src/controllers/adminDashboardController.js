import pool from "../config/db.js";

export const getAdminDashboard = async (req, res) => {

  try {

    const totalOrders = await pool.query(`
      SELECT COUNT(*) 
      FROM orders
      WHERE DATE(created_at) = CURRENT_DATE
    `);

    const pendingOrders = await pool.query(`
      SELECT COUNT(*)
      FROM orders
      WHERE status = 'pending'
    `);

    const revenueToday = await pool.query(`
      SELECT SUM(i.price * oi.quantity) as revenue
      FROM order_items oi
      JOIN items i ON oi.item_id = i.id
      JOIN orders o ON o.id = oi.order_id
      WHERE DATE(o.created_at) = CURRENT_DATE
    `);

    const lowStock = await pool.query(`
      SELECT id, name, current_stock
      FROM items
      WHERE current_stock < 10
    `);

    const topItems = await pool.query(`
      SELECT i.name, SUM(oi.quantity) as sold
      FROM order_items oi
      JOIN items i ON oi.item_id = i.id
      GROUP BY i.name
      ORDER BY sold DESC
      LIMIT 5
    `);

    res.json({
      total_orders_today: parseInt(totalOrders.rows[0].count),
      pending_orders: parseInt(pendingOrders.rows[0].count),
      revenue_today: revenueToday.rows[0].revenue || 0,
      low_stock_items: lowStock.rows,
      top_items: topItems.rows
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};