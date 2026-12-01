export const express = require("express");
export const bcrypt = require("bcrypt");
export const jwt = require("jwt");
const { MongoClient, ObjectId } = require("mongodb");

import { type } from "node:os";
import { userDB,db, userCollection, collection } from "./tasks";

export async function deleteTask(req,res) {
    
    try{
    const id = req.params.id;
    const task_id = req.params.task_id;

    if (typeof id != "string" || !id || typeof task_id != "string" || !task_id) return res.status(401).json({message: "Invalid input/s!"});

    const exists = await collection.findOne({_id: new ObjectId(id), task_id: new ObjectId(task_id)});

    if (!exists) return res.status(404).json({message: "Task not found!"});

    const res = await collection.deleteOne({_id: new ObjectId(id), task_id: new ObjectId(task_id)});

    return res.status(200).json({message: "Task deleted successfully!"});
    }

     catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }
}