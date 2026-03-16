import redis from "../config/redis.js";
import pool from "../config/db.js";

export const getPredictions = async () => {

  const today = new Date().toISOString().split("T")[0];

  const cacheKey = `predictions:${today}`;

  // Check Redis
  const cached = await redis.get(cacheKey);

  if (cached) {
    console.log("Serving predictions from Redis");
    return JSON.parse(cached);
  }

  // Query DB
  const result = await pool.query(
    `SELECT item_id, predicted_demand
     FROM predictions
     WHERE date=$1`,
    [today]
  );

  const predictions = result.rows;

  // Cache results
  await redis.set(cacheKey, JSON.stringify(predictions), "EX", 86400);

  return predictions;
};