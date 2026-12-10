import {} from "./user_details.js";

import dotenv from "dotenv";
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {connectDB} from "../config/database.js"
const cors = import("cors");

import {} from "./user-routes.js";

app.use("/user", userRoutes);

export const app = express();

dotenv.config();

app.use(express.json());
app.use(cors());

const { MongoClient, ObjectId } = import("mongodb");

export const client = new MongoClient("mongodb://localhost:27017/");

async function startServer() {
    try {
        await connectDB();

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });

    } catch (err) {
        console.error("Server startup failed:", err);
        process.exit(1);
    }
}

startServer();