import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "../config/database.js";
import userRoutes from "./user-routes.js";
import taskRoutes from "../Task operations/task-routes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/user", userRoutes);
app.use("/tasks", taskRoutes);
app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

const port = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    await connectDB();
    app.listen(port, () => console.log(`Server listening on port ${port}`));
  } catch (err) {
    console.error("Server startup failed:", err.message);
    process.exit(1);
  }
}

startServer();
