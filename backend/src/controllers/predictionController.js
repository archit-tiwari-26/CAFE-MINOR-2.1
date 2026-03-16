import redis from "../config/redis.js";

export const getPredictions = async (req, res) => {
  try {

    // Get today's date (YYYY-MM-DD)
    const today = new Date().toISOString().split("T")[0];

    const key = `predictions:${today}`;

    const predictions = await redis.get(key);

    if (!predictions) {
      return res.json([]);
    }

    res.json(JSON.parse(predictions));

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};