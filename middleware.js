import { ObjectId } from "mongodb";
import {express,app, client, db, collection,bcrypt} from "./main.js";

async function authMiddleware(req, res, next) {
    const header = req.get("Authorization");

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Unauthorized!"
        });
    }

    const token = header.slice(7);

    let decoded;

    try {
        decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
    } catch (err) {
        return res.status(401).json({
            message: "Invalid or expired token!"
        });
    }

    // Validate the user ID from the verified token.
    if (!ObjectId.isValid(decoded.sub)) {
        return res.status(401).json({
            message: "Invalid token identity!"
        });
    }

    try {
        // Load the current account and role from MongoDB.
        const user = await usersCollection.findOne({
            _id: new ObjectId(decoded.sub)
        });

        if (!user) {
            return res.status(401).json({
                message: "User no longer exists!"
            });
        }

        // token verification

        const tokenVer = user.tokenVersion;

        if (!Number.isInteger(decoded.tokenVersion)) {
        return res.status(401).json({
        message: "Invalid token!"
    });
}

        if (tokenVer !== decoded.tokenVersion) {
        return res.status(401).json({
        message: "Invalid or expired token!"
    });
}

        // Attach trusted, current account information.
        req.user = {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role
        };

        next();

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }
}