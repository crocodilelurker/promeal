import User from "../models/user_model";
import response from "../utils/responseHandler";
import bcrypt from "bcrypt";
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userExists = await User.findOne({
            email: email
        });
        if (!userExists)
            return response(res, 401, "No User Found", null);
        const isMatch = await bcrypt.compare(password, userExists.password);
        if (!isMatch) {
            return response(res, 401, "Wrong Creds", null);
        }
        // gen jwt token
        const payload = {
            id: userExists._id,
        }
        const token = jwtGenerate(payload);
        //token made  set it in 
        return response(res, 200, "Login Successfull", token)
    } catch (error) {
        return response(res, 500, "Internal Server Error at authController", null);
    }

}

const signup = async (req, res) => {

}