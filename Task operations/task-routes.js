export const express = import("express");
export const bcrypt = import("bcrypt");
export const jwt = import("jwt");

import { createTask } from "./create-task";
import { deleteTask } from "./delete-task.js";
import { authMiddleware } from "./Middlewares/middleware.js";
import { updateTasks } from "./update-task.js";
import { viewTasks } from "./view-task.js";

const router = express.Router();

router.post("/tasks/me",authMiddleware, createTask);
router.put("/tasks/me", authMiddleware, deleteTask);
router.patch("tasks/me", authMiddleware, updateTasks);
router.get("tasks/me", authMiddleware, viewTasks);
