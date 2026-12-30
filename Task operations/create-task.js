import { getCollections } from "../config/database.js";

export async function createTask(req, res) {

  try {

    const { title, description = "", status = "todo" } = req.body ?? {};

    if (typeof title !== "string" || !title.trim() || typeof description !== "string" ||
        !["todo", "in_progress", "done"].includes(status)) {
      return res.status(400).json({ message: "Title is required; status must be todo, in_progress, or done." });
    }

    const task = { userId: req.user.id, title: title.trim(), description: description.trim(), status, createdAt: new Date(), updatedAt: new Date(), revoked: false };
    const { tasksCollection } = getCollections();
    const result = await tasksCollection.insertOne(task);
    
    return res.status(201).json({ task: { id: result.insertedId.toString(), ...task } });

  } 
  
    catch (err) {
    console.error("Create task error:", err);
    return res.status(500).json({ message: "Internal server error." });
  }
}
