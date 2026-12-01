export const express = require("express");
export const bcrypt = require("bcrypt");
export const jwt = require("jwt");
const cors = require("cors");

const { MongoClient, ObjectId } = require("mongodb");

export const client = new MongoClient("mongodb://localhost:27017/");

export const db = client.db("tasks");
export const userDB = client.db("task_manager");
export const collection = db.collection("tasks");
export const userCollection = userDB.collection("task_manager");
