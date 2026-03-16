import axios from "axios";
import pool from "../config/db.js";
import redis from "../config/redis.js";

export const runPredictionJob = async () => {

  try {

    console.log("Running AI demand prediction...");

    const response = await axios.get("http://localhost:8000/predict");

    const predictions = response.data;

    const today = new Date().toISOString().split("T")[0];

    for (const item of predictions) {

      /* Check if item exists in DB */

      const itemCheck = await pool.query(
        `SELECT id FROM items WHERE id=$1`,
        [item.item_id]
      );

      if (itemCheck.rows.length === 0) {
        console.log(`Skipping deleted item ${item.item_id}`);
        continue;
      }

      for (const hourPrediction of item.hourly_predictions) {

        await pool.query(
          `INSERT INTO predictions 
           (item_id, predicted_demand, prediction_date, prediction_hour)
           VALUES ($1,$2,$3,$4)
           ON CONFLICT (item_id,prediction_date,prediction_hour)
           DO UPDATE SET predicted_demand=$2`,
          [
            item.item_id,
            hourPrediction.predicted_demand,
            today,
            hourPrediction.hour
          ]
        );

      }

    }

    /* Save predictions to Redis */

    await redis.set(
      `predictions:${today}`,
      JSON.stringify(predictions),
      "EX",
      86400
    );

    console.log("Prediction job completed");

  } catch (err) {

    console.error("Prediction job failed:", err.message);

  }

};