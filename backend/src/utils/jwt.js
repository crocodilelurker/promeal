import jwt from "jsonwebtoken"

export default jwtGenerate = async (data) => {
    const token = await jwt.sign(
        data,
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: "24h"
        }
    )
    return token;
}
