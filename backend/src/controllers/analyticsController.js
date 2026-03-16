import pool from "../config/db.js";

export const getTopItems = async (req, res) => {

  try {

    const result = await pool.query(`
      SELECT item_id, SUM(quantity) as total_sold
      FROM analytics_events
      GROUP BY item_id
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
      SELECT SUM(price * quantity) as revenue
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