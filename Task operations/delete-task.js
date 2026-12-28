import { ObjectId } from "mongodb";
import { getCollections } from "../config/database.js";

export async function deleteTask(req, res) {

  try {

    const { taskId } = req.params;

    if (!ObjectId.isValid(taskId)) return res.status(400).json({ message: "Invalid task ID." });

    const { tasksCollection } = getCollections();
    const result = await tasksCollection.deleteOne({ _id: new ObjectId(taskId), userId: req.user.id });

    if (!result.deletedCount) return res.status(404).json({ message: "Task not found." });
    
    return res.status(204).send();

  } 
  
    catch (err) {
    console.error("Delete task error:", err);
    return res.status(500).json({ message: "Internal server error." });
  }
}
