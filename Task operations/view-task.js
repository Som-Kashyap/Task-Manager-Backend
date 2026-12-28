import { getCollections } from "../config/database.js";

export async function viewTasks(req, res) {

  try {
    const { tasksCollection } = getCollections();
    const tasks = await tasksCollection.find({ userId: req.user.id }).sort({ createdAt: -1 }).toArray();
    return res.status(200).json({ tasks: tasks.map(({ _id, ...task }) => ({ id: _id.toString(), ...task })) });
  } 
    catch (err) {
    console.error("List tasks error:", err);
    return res.status(500).json({ message: "Internal server error." });
  }
  
}
