import pool from "../config/db.js";


/* -----------------------------
   GET CONGESTION SETTINGS
------------------------------ */

export const getCongestionSettings = async (req, res) => {
  try {

    const result = await pool.query(
      "SELECT id, max_orders, time_window_minutes FROM congestion_settings LIMIT 1"
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Congestion settings not found" });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.error("Fetch congestion settings error:", err);
    res.status(500).json({ error: err.message });
  }
};



/* -----------------------------
   UPDATE CONGESTION SETTINGS
------------------------------ */

export const updateCongestionSettings = async (req, res) => {
  try {

    const { max_orders, time_window_minutes } = req.body;

    const result = await pool.query(
      `UPDATE congestion_settings
       SET
         max_orders = $1,
         time_window_minutes = $2
       WHERE id = 1
       RETURNING id, max_orders, time_window_minutes`,
      [max_orders, time_window_minutes]
    );

    res.json(result.rows[0]);

  } catch (err) {
    console.error("Update congestion settings error:", err);
    res.status(500).json({ error: err.message });
  }
};