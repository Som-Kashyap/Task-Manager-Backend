import { ObjectId } from "mongodb";
import {express,app, client, db, collection,bcrypt, jwt, refreshTokensCollection} from "./main.js";
import { type } from "node:os";
import { tokenHash } from "./hash.js";

export async function userLogin(req,res){

    try{

        const {email,password} = req.body;

    if (typeof email !== "string" || !email ||typeof password !== "string" || !password) return res.status(401).json("Invalid credentials!");
    
    const user = await collection.findOne({email: email});

    const compare = bcrypt.compare(password, user.password);

    if (!compare) return res.status(401).json("Invalid credentials!");

    const accessToken = jwt.sign({

        sub: user._id.toString(),

    },
    process.env.JWT_SECRET,{
        expiresIn: "15m"
    })

    const refreshToken = jwt.sign({

        sub: user._id.toString(),
    },
    process.env.JWT_SECRET,{
        expiresIn: "7d"
    })

    const accessTokenHash = tokenHash(accessToken);
    const refreshTokenHash = tokenHash(refreshToken);

    await refreshTokensCollection.insertOne({_id: user._id.toString(), tokenHash: refreshTokenHash, expiresAt: new Date(Date.now() + 7*24*60*60*1000), createdAt: new Date()});

    return res.status(200).json({message:"Login successful!", user: {id: user._id.toString(), name: user._name, accessToken: user._accessTokenHash, refreshToken: user._refreshTokenHash}});
    }

     catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }

}