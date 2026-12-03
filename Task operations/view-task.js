export const express = require("express");
export const bcrypt = require("bcrypt");
export const jwt = require("jwt");
const { MongoClient, ObjectId } = require("mongodb");

import { type } from "node:os";
import { userDB,db, userCollection, collection } from "./tasks";

export async function viewTasks(req,res) {
    
    try{

     const id = req.params.id;
     const email = req.body.email;
    
        if (typeof email !== "string" || !email || typeof id !== "string" || !id ) return res.status(401).json({message: "Field cannot be empty!"});
    
        const user = await collection.findMany({_id: new ObjectId(id)});

        if (!user) return res.status(404).json({message: "Tasks not found!"});

        return res.status(200).json({task: user});
    }
     catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }
}