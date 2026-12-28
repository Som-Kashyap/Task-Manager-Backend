import bcrypt from "bcrypt";
import crypto from "node:crypto";

export function passwordHash(password) {
  return bcrypt.hash(password, 10);
}

export function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}

export function tokenHash(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
   