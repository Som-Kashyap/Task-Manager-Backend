// import jwt from "jsonwebtoken";
// import { getCollections } from "../config/database.js";
// import { verifyPassword, tokenHash } from "./hash.js";


// export async function regenerateToken(req,res) {
    
//     try{

//         const refreshToken = req.body.refreshToken;

//     if (!refreshToken || typeof refreshToken !== "string") return res.status(400).json({message: "Refresh token is required!"});

//     const verify = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

//     if (!verify) return res.status(401).json({message: "Unauthorized!"});

//     if (verify.type !== "refresh") return res.status(401).json({message: "Invalid token type!"});

//     const refreshTokenHash = tokenHash(refreshToken);

//     const {refreshTokensCollection} = getCollections();

//     const exists = await refreshTokensCollection.findOne({refreshTokenHash: refreshTokenHash});

//     if (!exists) return res.status(401).json({message: "Unauthorized, refresh token invalid!"});

//     }

//     catch(err){
        
//         console.error("Token regeneration error!",err);

//         return res.status(401).json({message: err});
        
//     }

// }