export const express = require("express");
export const bcrypt = require("bcrypt");
export const jwt = require("jwt");

import { createTask } from "./create-task";
import { authMiddleware } from "./Middlewares/middleware.js";

const router = express.Router();

router.get("/me",authMiddleware, createTask);