import cron from "node-cron";
import { applyDynamicDiscount } from "./discountService.js";

// Run every day at 3 PM
cron.schedule("0 15 * * *", () => {

  console.log("3 PM discount job started");

  applyDynamicDiscount();

});