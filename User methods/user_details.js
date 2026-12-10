import { ObjectId } from "mongodb";
import {getCollections} from "../config/database.js";

const collection = getCollections();

const usersCollection = collection.usersCollection;

export async function getUser(req,res) {

    try{
    const id = req.params.id;
    const email = req.body.email;

    if (typeof email !== "string" || !email || typeof id !== "string" || !id ) return res.status(401).json({message: "Field cannot be empty!"});

    const user = await usersCollection.findOne({_id: new ObjectId(id)}, {passwordHash:0});

    if (!user) return res.status(404).json({message: "user not found!"});

    return res.status(200).json({ user: {
                id: user._id.toString(),
                name: user.name,
                email: user.email
            }, message:"user fetched!"});
    }

    catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }
}
