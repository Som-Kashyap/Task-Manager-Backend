import jwt from "jsonwebtoken";
import { getCollections } from "../config/database.js";
import { verifyPassword, tokenHash } from "./hash.js";

export async function userLogin(req, res) {

  try {

    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const { usersCollection, refreshTokensCollection } = getCollections();
    const user = await usersCollection.findOne({ email: email.trim().toLowerCase() });
    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const secret = process.env.JWT_SECRET;
    const refreshSecret = process.env.JWT_REFRESH_SECRET;
    if (!secret || !refreshSecret) throw new Error("JWT_SECRET and JWT_REFRESH_SECRET must be configured.");

    const claims = { sub: user._id.toString(), tokenVersion: user.tokenVersion ?? 0 };
    const accessToken = jwt.sign({ ...claims, type: "access" }, secret, { expiresIn: "15m" });
    const refreshToken = jwt.sign({ ...claims, type: "refresh" }, refreshSecret, { expiresIn: "7d" });
    await refreshTokensCollection.insertOne({
    userId: user._id.toString(),
    tokenHash: tokenHash(refreshToken),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    createdAt: new Date(),
    revoked: false
});

    return res.status(200).json({ message: "Login successful.", user: { id: user._id.toString(), name: user.name, email: user.email }, accessToken, refreshToken });
  } 
    
    catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Internal server error." });
  }

}
