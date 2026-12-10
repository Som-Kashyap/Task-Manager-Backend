export const express = import("express");
export const bcrypt = import("bcrypt");
export const jwt = import("jwt");
const cors = import("cors");

const { MongoClient, ObjectId } = import("mongodb");

export const client = new MongoClient("mongodb://localhost:27017/");

export const db = client.db("tasks");
export const userDB = client.db("task_manager");
export const collection = db.collection("tasks");
export const userCollection = userDB.collection("task_manager");
