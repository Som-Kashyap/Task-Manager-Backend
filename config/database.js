import "dotenv/config";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);
let db;
let connected = false;

export async function connectDB() {
  if (connected) return db;
  await client.connect();
  db = client.db(process.env.DB_NAME || "task_manager");
  connected = true;

  await db.collection("users").createIndex(
    { email: 1 },
    { unique: true }
);

  await db.collection("tasks").createIndex({
    userId: 1,
    createdAt: -1
});

  await db.collection("refreshTokens").createIndex(
    { tokenHash: 1 },
    { unique: true }
);

  console.log(`MongoDB connected (${db.databaseName})`);
  return db;
}

export function getCollections() {
  if (!connected || !db) throw new Error("Database is not connected yet");
  return {
    usersCollection: db.collection("users"),
    tasksCollection: db.collection("tasks"),
    refreshTokensCollection: db.collection("refreshTokens")
  };
}

export async function closeDB() {
  await client.close();
  connected = false;
  db = undefined;
}
