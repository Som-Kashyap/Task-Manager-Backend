import { getCollections } from "../config/database.js";
import { passwordHash } from "./hash.js";

export async function userSignup(req, res) {
  try {
    const { name, email, password, age } = req.body ?? {};

    if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || password.length < 8 ||
        (age !== undefined && (!Number.isFinite(Number(age)) || Number(age) < 0))) {
      return res.status(400).json({ message: "Provide a name, valid email, password (8+ characters), and optional valid age." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const { usersCollection } = getCollections();
    const existing = await usersCollection.findOne({ email: normalizedEmail });
    if (existing) return res.status(409).json({ message: "Email is already registered." });

    const user = {
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: await passwordHash(password),
      ...(age !== undefined ? { age: Number(age) } : {}),
      tokenVersion: 0,
      createdAt: new Date()
      
    };

    const result = await usersCollection.insertOne(user);
    return res.status(201).json({ message: "User registered successfully.", user: { id: result.insertedId.toString(), name: user.name, email: user.email } });
  } 
    
    catch (err) {
    if (err?.code === 11000) return res.status(409).json({ message: "Email is already registered." });
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Internal server error." });
  }

}
