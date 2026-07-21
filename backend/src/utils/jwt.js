import jwt from "jsonwebtoken";

const jwtGenerate = (data) => {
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

export default jwtGenerate;
