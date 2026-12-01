import {authMiddleware} from "./middleware.js";
import {getUser} from "./user_details.js";
import {userSignup} from "./register_user.js";
import { userLogin } from "./user_login.js";

const express = require("express");
const router = express.Router();

router.get("/me", authMiddleware, getUser);

router.put("/me", userSignup);

router.put("/me", userLogin);

module.exports = router;