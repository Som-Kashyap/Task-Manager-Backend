import { ObjectId } from "mongodb";
import { getCollections } from "../config/database.js";
import { tokenHash } from "./hash.js";
import jwt from "jsonwebtoken";

export async function logout(req, res) {

    try {
        const refreshToken = req.body.refreshToken;

        if (!refreshToken || typeof refreshToken !== "string") {
            return res.status(400).json({
                message: "Refresh token is required!"
            });
        }

        const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        );

        if (decoded.sub !== req.user.id) {
    return res.status(401).json({
        message: "Refresh token does not belong to this user!"
    });
}

        if (
            decoded.type !== "refresh" ||
            !ObjectId.isValid(decoded.sub)
        ) {
            return res.status(401).json({
                message: "Invalid refresh token!"
            });
        }

        const { refreshTokensCollection } = getCollections();

        const hashedToken = tokenHash(refreshToken);

        const result = await refreshTokensCollection.updateOne(
            {
                tokenHash: hashedToken,
                userId: decoded.sub,
                revoked: false
            },
            {
                $set: { revoked: true }
            }
        );

        if (result.modifiedCount === 0) {
            return res.status(401).json({
                message: "Invalid or already revoked refresh session!"
            });
        }

        return res.status(200).json({
            message: "Logout successful!"
        });

    } catch (err) {
        console.error(err);

        if (
            err.name === "JsonWebTokenError" ||
            err.name === "TokenExpiredError" ||
            err.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                message: "Invalid or expired refresh token!"
            });
        }

        return res.status(500).json({
            message: "Internal server error!"
        });
    }
}
