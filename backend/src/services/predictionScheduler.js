import cron from "node-cron";
import { runPredictionJob } from "./predictionJob.js";

// Run once every day at 2 AM
cron.schedule("0 7 * * *", () => {

  console.log("Starting daily prediction job...");

  runPredictionJob();

});

