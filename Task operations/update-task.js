import { ObjectId } from "mongodb";
import { getCollections } from "../config/database.js";

export async function updateTasks(req, res) {
  try {

    const { taskId } = req.params;

    if (!ObjectId.isValid(taskId)) return res.status(400).json({ message: "Invalid task ID." });
    const { title, description, status } = req.body ?? {};

    const update = {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) return res.status(400).json({ message: "Title cannot be empty." });
      update.title = title.trim();
    }
    if (description !== undefined) {
      if (typeof description !== "string") return res.status(400).json({ message: "Description must be a string." });
      update.description = description.trim();
    }
    if (status !== undefined) {
      if (!["todo", "in_progress", "done"].includes(status)) return res.status(400).json({ message: "Invalid task status." });
      update.status = status;
    }
    if (!Object.keys(update).length) return res.status(400).json({ message: "Provide at least one field to update." });
    update.updatedAt = new Date();

    const { tasksCollection } = getCollections();
    const result = await tasksCollection.findOneAndUpdate({ _id: new ObjectId(taskId), userId: req.user.id }, { $set: update }, { returnDocument: "after" });
    if (!result) return res.status(404).json({ message: "Task not found." });
    const { _id, ...task } = result;
    return res.status(200).json({ task: { id: _id.toString(), ...task } });
    
  } 
  
    catch (err) {
    console.error("Update task error:", err);
    return res.status(500).json({ message: "Internal server error." });
  }
}
