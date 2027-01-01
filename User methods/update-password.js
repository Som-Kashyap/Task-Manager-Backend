import { ObjectId } from "mongodb";
import { getCollections } from "../config/database.js";
import { passwordHash, tokenHash, verifyPassword } from "./hash.js";
import jwt from "jsonwebtoken";


export async function updatePassword(req, res) {
    
    try {
        const { password, newPassword } = req.body;

        if (
            !password ||
            typeof password !== "string" ||
            !newPassword ||
            typeof newPassword !== "string" ||
            newPassword.length < 8
        ) {
            return res.status(400).json({
                message: "Valid current and new passwords are required. New password must be at least 8 characters long!"
            });
        }

        const { usersCollection, refreshTokensCollection } = getCollections();

        const user = await usersCollection.findOne({
            _id: new ObjectId(req.user.id)
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found!"
            });
        }

        const isPasswordCorrect = await verifyPassword(
            password,
            user.passwordHash
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Current password is incorrect!"
            });
        }

        const newPasswordHash = await passwordHash(newPassword);

        const save = await usersCollection.updateOne(
            {
                _id: user._id,
                tokenVersion: user.tokenVersion ?? 0
            },
            {
                $set: { passwordHash: newPasswordHash },
                $inc: { tokenVersion: 1 }
            }
        );

        if (save.modifiedCount === 0) {
            return res.status(409).json({
                message: "Password update failed. Please retry!"
            });
        }

        await refreshTokensCollection.updateMany(
            {
                userId: user._id,
                revoked: false
            },
            {
                $set: { revoked: true }
            }
        );

        return res.status(200).json({
            message: "Password updated successfully! Please log in again."
        });

    } catch (err) {
        console.error("Password update error:", err);

        return res.status(500).json({
            message: "Internal server error!"
        });
    }
}
