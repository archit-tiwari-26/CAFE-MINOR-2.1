import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import "./services/cronJobs.js";
import "./services/predictionScheduler.js";
import "./services/analyticsScheduler.js";
import { runPredictionJob } from "./services/predictionJob.js";


import authRoutes from "./routes/authRoutes.js";
import itemRoutes from "./routes/itemRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import predictionRoutes from "./routes/predictionRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import discountRoutes from "./routes/discountRoutes.js";
import canteenRoutes from "./routes/canteenRoutes.js";
import adminAnalyticsRoutes from "./routes/adminAnalyticsRoutes.js";
import adminDashboardRoutes from "./routes/adminDashboardRoutes.js";
import congestionRoutes from "./routes/congestionRoutes.js";

runPredictionJob();

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.use(cors());
app.use(express.json());


app.use("/api/admin", adminDashboardRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/predictions", predictionRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/congestion-settings", congestionRoutes);
app.use("/api/discounts", discountRoutes);
app.use("/api/canteen", canteenRoutes);
app.use("/api/admin", adminAnalyticsRoutes);
app.get("/", (req, res) => {
  res.send("Smart Canteen Backend Running");
});

io.on("connection", (socket) => {
  console.log("Student connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Student disconnected");
  });
});

const PORT = process.env.PORT || 5050;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export { io };