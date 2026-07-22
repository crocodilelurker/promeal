import jwt from "jsonwebtoken";

export const jwtGenerate = (data) => {
    const token = jwt.sign(
        data,
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: "24h"
        }
    );
    return token;
};
export const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
}
