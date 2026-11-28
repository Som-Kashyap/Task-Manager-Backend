import { ObjectId } from "mongodb";
import {express,app, client, db, collection,bcrypt} from "./main.js";
import { type } from "node:os";

app.patch("/login", async(req,res) => {

    const {email,password} = req.body;

    if (typeof email !== "string" || !email ||typeof password !== "string" || !password) return res.status(401).json("Invalid credentials!");
    
    const user = await collection.findOne({email: email});

    const compare = bcrypt.compare(password, user.password);

    if (!compare) return res.status(401).json("Invalid credentials!");

})