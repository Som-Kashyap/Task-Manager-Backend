import express from "express";
import { authMiddleware } from "../Middlewares/middleware.js";
import { createTask } from "./create-task.js";
import { deleteTask } from "./delete-task.js";
import { updateTasks } from "./update-task.js";
import { viewTasks } from "./view-task.js";

const router = express.Router();
router.use(authMiddleware);
router.post("/", createTask);
router.get("/", viewTasks);
router.patch("/:taskId", updateTasks);
router.delete("/:taskId", deleteTask);
export default router;
