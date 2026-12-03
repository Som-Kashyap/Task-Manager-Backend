export const express = require("express");
export const bcrypt = require("bcrypt");
export const jwt = require("jwt");
const { MongoClient, ObjectId } = require("mongodb");

import { type } from "node:os";
import { userDB,db, userCollection, collection } from "./tasks";

export async function updateTasks(req,res) {
    
    try{

    const id = req.params.id;
    const task_id = req.params.task_id;
    const newTask = req.body.newTask;

    if (typeof id != "string" || !id || typeof task_id != "string" || !task_id || typeof newTask != "string" || !newTask) return res.status(401).json({message: "Invalid input/s!"});

    const exists = await collection.findOne({_id: new ObjectId(id), task_id: new ObjectId(task_id)});

    if (!exists) return res.status(404).json({message: "Task not found!"});

    const update = await collection.updateOne({_id: new ObjectId(id.trim())}, {task: newTask});

    if (update.matchedCount === 0) return res.status(204).json({message: "Task could not be updated!"});

    return res.status(200).json({message: "Task updated successfully!", update: update.task});
    }

    catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }
}