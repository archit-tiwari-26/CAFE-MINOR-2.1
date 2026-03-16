import pool from "../config/db.js";

let analyticsBuffer = [];

// Add analytics event to buffer
export const addAnalyticsEvent = (event) => {
  analyticsBuffer.push(event);
};

// Flush events to database
export const flushAnalytics = async () => {

  if (analyticsBuffer.length === 0) return;

  try {

    const values = [];
    const placeholders = [];

    analyticsBuffer.forEach((event, index) => {

      const baseIndex = index * 3;

      placeholders.push(
        `($${baseIndex + 1}, $${baseIndex + 2}, $${baseIndex + 3})`
      );

      values.push(
        event.item_id,
        event.quantity,
        event.timestamp
      );
    });

    const query = `
      INSERT INTO analytics (item_id, quantity, created_at)
      VALUES ${placeholders.join(",")}
    `;

    await pool.query(query, values);

    console.log(`Inserted ${analyticsBuffer.length} analytics events`);

    analyticsBuffer = [];

  } catch (err) {

    console.error("Analytics batch insert error:", err.message);

  }
};