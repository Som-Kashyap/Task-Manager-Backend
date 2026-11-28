const crypto = require("crypto");

export function passwordHash(password) {

    const hash = bcrypt.hash(password,10);

    return hash;

}

export function tokenHash(token) {

    const hash = crypto.createHash("sha256").update(token).digest("hex");

    return hash;
    
}