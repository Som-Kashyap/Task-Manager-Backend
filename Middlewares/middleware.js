import jwt from "jsonwebtoken";
import { ObjectId } from "mongodb";
import { getCollections } from "../config/database.js";

export async function authMiddleware(req, res, next) {

  const header = req.get("Authorization");
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ message: "Bearer token required." });

  let decoded;
  try {
    decoded = jwt.verify(header.slice(7), process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: "Invalid or expired access token." });
  }
  if (decoded.type !== "access" || !ObjectId.isValid(decoded.sub)) {
    return res.status(401).json({ message: "Invalid access token." });
  }

  try {
    const { usersCollection } = getCollections();

    const user = await usersCollection.findOne({ _id: new ObjectId(decoded.sub) });

    if (!user || (user.tokenVersion ?? 0) !== (decoded.tokenVersion ?? 0)) {
      return res.status(401).json({ message: "Token is no longer valid." });
    }

    req.user = { id: user._id.toString(), name: user.name, email: user.email };
    
    return next();

  } 
    catch (err) {
    console.error("Auth middleware error:", err);
    return res.status(500).json({ message: "Internal server error." });
  }
}
