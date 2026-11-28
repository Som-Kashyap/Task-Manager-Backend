import { ObjectId } from "mongodb";
import {express,app, client, db, collection,bcrypt} from "./main.js";
import { type } from "node:os";

export function passwordHash(password) {

    const hash = bcrypt.hash(password,10);

    return hash;

}

export async function userSignup(req,res) {

    try{

    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;
    const age = req.body.age;

    if ( typeof name !== "string" || !name || typeof email !== "string" || !email || typeof password !== "string" || password.length < 8 || typeof age !== "string" || !age) return res.status(401).json({message: "Invalid Input/s!"});

    const result = await collection.insertOne({ name: name.trim(), email: email.trim().toLowerCase(), password: passwordHash(password), age: Number(age.trim())});

    if (!result) return res.status(401).json("Registration unsuccessful!");

    return res.status(200).json("User registered successfully!");

    }
    catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }

}