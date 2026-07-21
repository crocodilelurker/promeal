import User from "../models/user_model";
import dailyCalculator from "../utils/dailyCalculator";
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
    try {
        const { name, age, email, phone, password, gender, weight, height, target, activity_level, calc_mode } = req.body;
        // there are 3 bmi modes
        if (calc_mode != "mifflin" || calc_mode != "harris" || calc_mode != "who" || gender != "male" || gender != "female" || activity_level != "sedentary" || activity_level != "light" || activity_level != "moderate" || activity_level != "active" || activity_level != "heavy")
            return response(res, 400, "Wrong Request enter proper enums", none)
        const dailyData = dailyCalculator(age, gender, height, weight, activity_level, target);
        //daily data calculated

    } catch (error) {
        return response(res, 500, "Internal Server Error at authController", null);
    }
}