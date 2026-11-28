import {authMiddleware} from "./middleware.js";
import {getUser} from "./user_details.js";
import {userSignup} from "./register_user.js";

const express = require("express");
const router = express.Router();

router.get("/me", authMiddleware, getUser);

router.put("/me", userSignup);

module.exports = router;