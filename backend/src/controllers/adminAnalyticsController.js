import pool from "../config/db.js";

export const getTopItems = async (req, res) => {

  try {

    const result = await pool.query(`
      SELECT i.id, i.name, SUM(oi.quantity) as total_sold
      FROM order_items oi
      JOIN items i ON oi.item_id = i.id
      GROUP BY i.id, i.name
      ORDER BY total_sold DESC
      LIMIT 10
    `);

    res.json(result.rows);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};

export const getRevenue = async (req, res) => {

  try {

    const result = await pool.query(`
      SELECT SUM(i.price * oi.quantity) as total_revenue
      FROM order_items oi
      JOIN items i ON oi.item_id = i.id
    `);

    res.json(result.rows[0]);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};

export const getOrdersPerDay = async (req, res) => {

  try {

    const result = await pool.query(`
      SELECT DATE(created_at) as date, COUNT(*) as orders
      FROM orders
      GROUP BY DATE(created_at)
      ORDER BY date DESC
      LIMIT 7
    `);

    res.json(result.rows);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};