import pool from "../config/db.js";
import { applyDynamicDiscount } from "../services/discountService.js";

/* ===============================
   GET CURRENT DISCOUNT SETTINGS
================================ */

export const getDiscounts = async (req, res) => {
  try {

    const result = await pool.query(
      `
      SELECT sales_threshold_percent, discount_percent
      FROM discount_settings
      ORDER BY created_at DESC
      LIMIT 1
      `
    );

    res.json(result.rows[0] || {});

  } catch (err) {

    console.error("Get discount settings error:", err);
    res.status(500).json({ error: err.message });

  }
};


/* ===============================
   UPDATE SETTINGS
================================ */

export const updateDiscountSettings = async (req, res) => {

  try {

    const { sales_threshold_percent, discount_percent } = req.body;

    if (
      sales_threshold_percent === undefined ||
      discount_percent === undefined
    ) {
      return res.status(400).json({
        error: "Invalid discount settings"
      });
    }

    const result = await pool.query(
      `
      INSERT INTO discount_settings
      (sales_threshold_percent, discount_percent, created_at)
      VALUES ($1, $2, CURRENT_TIMESTAMP)
      RETURNING *
      `,
      [sales_threshold_percent, discount_percent]
    );

    res.json(result.rows[0]);

  } catch (err) {

    console.error("Update discount settings error:", err);
    res.status(500).json({ error: err.message });

  }

};


/* ===============================
   APPLY DISCOUNT NOW
================================ */

export const applyDiscountNow = async (req, res) => {

  try {

    await applyDynamicDiscount();

    res.json({
      message: "Dynamic discount applied successfully"
    });

  } catch (err) {

    console.error("Apply discount error:", err);

    res.status(500).json({
      error: err.message
    });

  }

};