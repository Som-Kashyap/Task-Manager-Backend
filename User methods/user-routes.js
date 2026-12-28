import express from "express";
import { authMiddleware } from "../Middlewares/middleware.js";
import { getUser } from "./user_details.js";
import { userSignup } from "./register_user.js";
import { userLogin } from "./user_login.js";

const router = express.Router();
router.post("/signup", userSignup);
router.post("/login", userLogin);
router.get("/me", authMiddleware, getUser);
export default router;
