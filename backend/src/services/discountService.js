import pool from "../config/db.js";
import { io } from "../server.js";
import redis from "../config/redis.js";

export const applyDynamicDiscount = async () => {

  try {

    console.log("Running dynamic discount check...");

    /* -----------------------------
       1️⃣ Get latest settings
    ------------------------------ */

    const settingsResult = await pool.query(
      `
      SELECT sales_threshold_percent, discount_percent
      FROM discount_settings
      ORDER BY created_at DESC
      LIMIT 1
      `
    );

    if (!settingsResult.rows.length) {
      console.log("No discount settings found");
      return;
    }

    const { sales_threshold_percent, discount_percent } =
      settingsResult.rows[0];

    /* -----------------------------
       2️⃣ Apply discount
    ------------------------------ */

    const result = await pool.query(
      `
      UPDATE items
      SET price = ROUND(price * (1 - $1 / 100.0), 2)
      WHERE
        initial_stock > 0
        AND current_stock > 0
        AND ((initial_stock - current_stock) * 100.0 / initial_stock) < $2
      RETURNING *
      `,
      [discount_percent, sales_threshold_percent]
    );

    const updatedItems = result.rows;

    console.log(`Discount applied to ${updatedItems.length} items`);

    /* -----------------------------
       3️⃣ Clear menu cache
    ------------------------------ */

    await redis.del("menu");

    /* -----------------------------
       4️⃣ Real-time updates
    ------------------------------ */

    for (const item of updatedItems) {
      io.emit("priceUpdated", item);
    }

    console.log("Dynamic discount process completed");

  } catch (err) {

    console.error("Discount service error:", err.message);

  }

};