import jwt from "jsonwebtoken";
import { getCollections } from "../config/database.js";
import { verifyPassword, tokenHash } from "./hash.js";
import { ObjectId } from "mongodb";


export async function regenerateToken(req, res) {
    
    try {
        const refreshToken = req.body.refreshToken;

        if (!refreshToken || typeof refreshToken !== "string") {
            return res.status(400).json({
                message: "Refresh token is required!"
            });
        }

        const verify = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        );

        if (verify.type !== "refresh") {
            return res.status(401).json({
                message: "Invalid refresh token!"
            });
        }

        const refreshTokenHash = tokenHash(refreshToken);

        const { refreshTokensCollection, usersCollection } = getCollections();

        const exists = await refreshTokensCollection.findOne({
            refreshTokenHash
        });

        if (!exists || exists.revoked || exists.expiresAt <= new Date()) {
            return res.status(401).json({
                message: "Invalid refresh session!"
            });
        }

        const user = await usersCollection.findOne({
            _id: new ObjectId(verify.sub)
        });

        if (!user || exists.userId !== user._id.toString()) {
            return res.status(401).json({
                message: "Invalid refresh session!"
            });
        }

        if ((user.tokenVersion ?? 0) !== (verify.tokenVersion ?? 0)) {
            return res.status(401).json({
                message: "Invalid refresh session!"
            });
        }

        const claims = {
            sub: user._id.toString(),
            tokenVersion: user.tokenVersion ?? 0
        };

        const newAccessToken = jwt.sign(
            { ...claims, type: "access" },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );

        const newRefreshToken = jwt.sign(
            { ...claims, type: "refresh" },
            process.env.JWT_REFRESH_SECRET,
            { expiresIn: "7d" }
        );

        const newRefreshTokenHash = tokenHash(newRefreshToken);

        const markRevoked = await refreshTokensCollection.updateOne(
            { _id: exists._id, revoked: false },
            { $set: { revoked: true } }
        );

        if (markRevoked.modifiedCount === 0) {
            return res.status(401).json({
                message: "Refresh token already used or revoked!"
            });
        }

        await refreshTokensCollection.insertOne({
            userId: user._id.toString(),
            refreshTokenHash: newRefreshTokenHash,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            createdAt: new Date(),
            revoked: false
        });

        return res.status(200).json({
            message: "Tokens successfully regenerated!",
            userId: user._id.toString(),
            name: user.name,
            email: user.email,
            accessToken: newAccessToken,
            refreshToken: newRefreshToken
        });

    } catch (err) {
        console.error("Token regeneration error:", err);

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
