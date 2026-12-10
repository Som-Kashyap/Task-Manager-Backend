import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);

let db;

export async function connectDB() {
    try {
        await client.connect();

        db = client.db("task_manager");

        console.log("MongoDB connected successfully!");

    } catch (err) {
        console.error("MongoDB connection failed:", err);
        throw err;
    }
}

export function getCollections() {
    if (!db) {
        throw new Error("Database is not connected yet!");
    }

    return {
        usersCollection: db.collection("users"),
        tasksCollection: db.collection("tasks"),
        refreshTokensCollection: db.collection("refreshTokens")
    };
}