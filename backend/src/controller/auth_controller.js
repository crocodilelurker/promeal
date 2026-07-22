import User from "../models/user_model.js";
import dailyCalculator from "../utils/dailyCalculator.js";
import response from "../utils/responseHandler.js";
import { jwtGenerate } from "../utils/jwt.js";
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
        return response(res, 500, "Internal Server Error at authController", error.message || error);
    }

}

const signup = async (req, res) => {
    try {
        const { name, age, email, phone, password, gender, weight, height, target, activity_level, calc_mode } = req.body;
        // check enums
        const validCalcModes = ["mifflin", "harris", "who"];
        const validGenders = ["male", "female"];
        const validActivityLevels = ["sedentary", "light", "moderate", "active", "heavy"];

        if (!validCalcModes.includes(calc_mode) || !validGenders.includes(gender) || !validActivityLevels.includes(activity_level)) {
            return response(res, 400, "Wrong Request enter proper enums", null);
        }
        const dailyData = dailyCalculator(age, gender, height, weight, activity_level, target, calc_mode);
        //daily data calculate
        //hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            age,
            email,
            phone,
            password: hashedPassword,
            gender,
            weight,
            height,
            target,
            activity_level,
            daily_calories: dailyData.daily_calories,
            daily_carbs: dailyData.daily_carbs,
            daily_fat: dailyData.daily_fat,
            daily_proteins: dailyData.daily_proteins,
            bmr: dailyData.bmr,
            tdee: dailyData.tdee,
            bmi: dailyData.bmi
        })
        return response(res, 201, "user created sucess", {
            name,
            age,
            email,
            id: user._id
        })


    } catch (error) {
        return response(res, 500, "Internal Server Error at authController", error.message || error);
    }
}

export {
    signup,
    login
}