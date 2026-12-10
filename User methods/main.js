import {} from "./user_details.js";

export const express = import("express");
export const bcrypt = import("bcrypt");
export const jwt = import("jwt");
const cors = import("cors");

import {} from "./user-routes.js";

app.use("/user", userRoutes);

export const app = express();

app.use(express.json());
app.use(cors());

const { MongoClient, ObjectId } = import("mongodb");

export const client = new MongoClient("mongodb://localhost:27017/");

export const db = client.db("task_manager");
export const collection = db.collection("task_manager");
export const refreshTokensCollection = db.collection("refreshTokens");

app.listen(3000);