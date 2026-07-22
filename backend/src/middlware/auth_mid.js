import response from "../utils/responseHandler.js";
import { verifyToken } from "../utils/jwt.js";
import User from "../models/user_model.js";

const checkAuthStatus = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return response(res, 401, "Unauthorized no authHeader");
        }
        if (!authHeader.startsWith("Bearer ")) {
            return response(res, 401, "Unauthorized Bearer Format wrong");
        }
        const token = authHeader.split(" ")[1];
        const decoded = verifyToken(token);
        const userExists = await User.findById(decoded.id).select("-password");

        if (!userExists)
            return response(res, 401, "Unauthorized User doesnt exist ", null);
        req.user = userExists;
        next();
    } catch (error) {
        console.error("error in checkAuthStatus ", error)
    }
}

export default checkAuthStatus;