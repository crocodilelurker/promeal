import User from "../models/user_model.js";
import dailyCalculator from "../utils/dailyCalculator.js";
import response from "../utils/responseHandler.js";
import { jwtGenerate } from "../utils/jwt.js";
import bcrypt from "bcrypt";
import { isEmpty, isValidEmail, isPositiveNumber, isValidEnum } from "../utils/validator.js";

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (isEmpty(email) || !isValidEmail(email)) {
            return response(res, 400, "Valid email is required", null);
        }
        if (isEmpty(password) || typeof password !== "string") {
            return response(res, 400, "Password is required", null);
        }

        const userExists = await User.findOne({ email: email.trim() });
        if (!userExists) {
            return response(res, 401, "Invalid email or password", null);
        }

        const isMatch = await bcrypt.compare(password, userExists.password);
        if (!isMatch) {
            return response(res, 401, "Invalid email or password", null);
        }

        const payload = {
            id: userExists._id,
        };
        const token = jwtGenerate(payload);

        return response(res, 200, "Login successful", { token });
    } catch (error) {
        console.error("Error in login controller: ", error);
        return response(res, 500, "Internal Server Error at authController", error.message || error);
    }
};

const signup = async (req, res) => {
    try {
        const {
            name,
            age,
            email,
            phone,
            password,
            gender,
            weight,
            height,
            target,
            activity_level,
            calc_mode,
            diet_type
        } = req.body;

        // Input validations
        if (isEmpty(name) || typeof name !== "string") {
            return response(res, 400, "Name is required and must be a valid text", null);
        }
        if (isEmpty(email) || !isValidEmail(email)) {
            return response(res, 400, "A valid email address is required", null);
        }
        if (isEmpty(phone) || typeof phone !== "string") {
            return response(res, 400, "Phone number is required", null);
        }
        if (isEmpty(password) || typeof password !== "string" || password.length < 6) {
            return response(res, 400, "Password is required and must be at least 6 characters long", null);
        }

        if (!isPositiveNumber(age)) {
            return response(res, 400, "Age is required and must be a positive number", null);
        }
        if (!isPositiveNumber(weight)) {
            return response(res, 400, "Weight is required and must be a positive number", null);
        }
        if (!isPositiveNumber(height)) {
            return response(res, 400, "Height is required and must be a positive number", null);
        }

        const validGenders = ["male", "female"];
        const validTargets = ["lose", "maintain", "gain"];
        const validActivityLevels = ["sedentary", "light", "moderate", "active", "heavy"];
        const validCalcModes = ["mifflin", "harris", "who"];
        const validDietTypes = ["veg", "non-veg"];

        if (!isValidEnum(gender, validGenders)) {
            return response(res, 400, `Gender must be one of: ${validGenders.join(", ")}`, null);
        }
        if (!isValidEnum(target, validTargets)) {
            return response(res, 400, `Target must be one of: ${validTargets.join(", ")}`, null);
        }
        if (!isValidEnum(activity_level, validActivityLevels)) {
            return response(res, 400, `Activity level must be one of: ${validActivityLevels.join(", ")}`, null);
        }
        if (!isValidEnum(calc_mode, validCalcModes)) {
            return response(res, 400, `Calc mode must be one of: ${validCalcModes.join(", ")}`, null);
        }
        if (!isValidEnum(diet_type, validDietTypes)) {
            return response(res, 400, `Diet type must be one of: ${validDietTypes.join(", ")}`, null);
        }

        // Check duplicate user
        const existingUser = await User.findOne({ email: email.trim() });
        if (existingUser) {
            return response(res, 400, "User with this email already exists", null);
        }

        const dailyData = dailyCalculator(
            Number(age),
            gender,
            Number(height),
            Number(weight),
            activity_level,
            target,
            calc_mode
        );

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name: name.trim(),
            age: Number(age),
            email: email.trim(),
            phone: phone.trim(),
            password: hashedPassword,
            gender,
            weight: Number(weight),
            height: Number(height),
            target,
            activity_level,
            daily_calories: dailyData.daily_calories,
            daily_carbs: dailyData.daily_carbs,
            daily_fat: dailyData.daily_fat,
            daily_proteins: dailyData.daily_proteins,
            bmr: dailyData.bmr,
            tdee: dailyData.tdee,
            bmi: dailyData.bmi,
            diet_type
        });

        return response(res, 201, "User registered successfully", {
            id: user._id,
            name: user.name,
            email: user.email,
            age: user.age
        });
    } catch (error) {
        console.error("Error in signup controller: ", error);
        return response(res, 500, "Internal Server Error at authController", error.message || error);
    }
};

export {
    signup,
    login
};