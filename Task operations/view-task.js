
import { getCollections } from "../config/database.js";

export async function viewTasks(req, res) {

  try {

    const { tasksCollection } = getCollections();


    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;


    if (!Number.isInteger(page) || page < 1) {
      return res.status(400).json({
        message: "Page must be a positive integer."
      });
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      return res.status(400).json({
        message: "Limit must be between 1 and 100."
      });
    }

    const skip = (page - 1) * limit;

    const totalTasks = await tasksCollection.countDocuments({
      userId: req.user.id
    });

    const tasks = await tasksCollection
      .find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();

    return res.status(200).json({
      tasks: tasks.map(({ _id, ...task }) => ({
        id: _id.toString(),
        ...task
      })),
      pagination: {
        currentPage: page,
        limit,
        totalTasks,
        totalPages: Math.ceil(totalTasks / limit)
      }
    });

  } 
    
    catch (err) {
    console.error("List tasks error:", err);
    return res.status(500).json({
      message: "Internal server error."
    });
  }

}
