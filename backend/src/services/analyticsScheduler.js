import cron from "node-cron";
import { flushAnalytics } from "./analyticsQueue.js";

// run every 40 seconds
cron.schedule("*/40 * * * * *", () => {

  flushAnalytics();

});