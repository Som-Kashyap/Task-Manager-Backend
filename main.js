import {} from "./user_details";

export const express = require("express");
export const bcrypt = require("bcrypt");
export const jwt = require("jwt");
const cors = require("cors");

export const app = express();

app.use(express.json());
app.use(cors());

const { MongoClient, ObjectId } = require("mongodb");

export const client = new MongoClient("mongodb://localhost:27017/");

export const db = client.db("task_manager");
export const collection = db.collection("task_manager");
