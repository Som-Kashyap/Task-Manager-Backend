import { ObjectId } from "mongodb";
import { getCollections } from "../config/database.js";

export async function viewtask(req, res) {

    try {
        const taskId = req.params.taskId;

        if (!ObjectId.isValid(taskId)) {
            return res.status(400).json({
                message: "A valid id is required!"
            });
        }

        const { tasksCollection } = getCollections();

        const result = await tasksCollection.findOne({
            _id: new ObjectId(taskId),
            userId: req.user.id
        });

        if (!result) {
            return res.status(404).json({
                message: "Task not found!"
            });
        }

        const { _id, ...taskData } = result;

    return res.status(200).json({
    message: "Task found successfully!",
    result: {
        id: _id.toString(),
        ...taskData
    }
});

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }
}