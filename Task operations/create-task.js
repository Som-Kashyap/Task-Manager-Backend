export const express = require("express");
export const bcrypt = require("bcrypt");
export const jwt = require("jwt");
const { MongoClient, ObjectId } = require("mongodb");

import { userDB,db, userCollection, collection } from "./tasks";

export async function createTask(req,res) {
    
    try{
    const id = req.params.id;
    const task = req.body.task;
    const task_status = req.body.task_status;

    if (typeof task != "string" || !task || typeof task_status != "string" || !task_status) return res.status(401).json("Invalid task!");

    const res = await collection.insertOne({ _id: new ObjectId(id), task_id: new ObjectId(), task: task, task_status: task_status.trim()});

    return res.status(200).json({message: "Task added successfully!", task: res.task});
    }

     catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }
}