import response from "../utils/responseHandler.js";
import { verifyToken } from "../utils/jwt.js";
import User from "../models/user_model.js";

const checkAuthStatus = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return response(res, 401, "Unauthorized: No authorization header provided", null);
        }
        if (!authHeader.startsWith("Bearer ")) {
            return response(res, 401, "Unauthorized: Bearer format required", null);
        }
        const token = authHeader.split(" ")[1];
        if (!token) {
            return response(res, 401, "Unauthorized: Token is missing", null);
        }

        const decoded = verifyToken(token);
        if (!decoded || !decoded.id) {
            return response(res, 401, "Unauthorized: Invalid token payload", null);
        }

        const userExists = await User.findById(decoded.id).select("-password");

        if (!userExists) {
            return response(res, 401, "Unauthorized: User does not exist", null);
        }

        req.user = { id: userExists._id, ...userExists.toObject() };
        next();
    } catch (error) {
        console.error("error in checkAuthStatus: ", error.message || error);
        return response(res, 401, "Unauthorized: Invalid or expired token", null);
    }
};

export default checkAuthStatus;