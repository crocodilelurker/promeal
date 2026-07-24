import User from "../models/user_model.js";
import response from "../utils/responseHandler.js";
import bcrypt from "bcrypt";
import dailyCalculator from "../utils/dailyCalculator.js";
import { isEmpty, isValidEmail, isPositiveNumber, isValidEnum } from "../utils/validator.js";

const updateUserDetails = async (req, res) => {
    try {
        const { name, email, phone, diet } = req.body;
        const validDietTypes = ["veg", "non-veg"];

        if (diet !== undefined && !validDietTypes.includes(diet)) {
            return response(res, 400, `Diet type must be one of: ${validDietTypes.join(", ")}`, null);
        }
        if (email !== undefined && (!isValidEmail(email))) {
            return response(res, 400, "Invalid email address format", null);
        }
        if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
            return response(res, 400, "Name must be a valid non-empty text", null);
        }
        if (phone !== undefined && (typeof phone !== "string" || phone.trim() === "")) {
            return response(res, 400, "Phone must be a valid non-empty text", null);
        }

        const userid = req.user?.id;
        let userExists = await User.findById(userid);
        if (!userExists) {
            return response(res, 404, "User not found", null);
        }

        if (name !== undefined) userExists.name = name.trim();
        if (email !== undefined) {
            const emailInUse = await User.findOne({ email: email.trim(), _id: { $ne: userid } });
            if (emailInUse) {
                return response(res, 400, "Email is already in use by another account", null);
            }
            userExists.email = email.trim();
        }
        if (phone !== undefined) userExists.phone = phone.trim();
        if (diet !== undefined) userExists.diet_type = diet;

        await userExists.save();

        const updatedUser = userExists.toObject();
        delete updatedUser.password;

        return response(res, 200, "User details updated successfully", updatedUser);
    } catch (error) {
        console.error("Error in updateUserDetails: ", error);
        return response(res, 500, "Internal server error at updateUserDetails", error.message || error);
    }
};

const updatePassword = async (req, res) => {
    try {
        const userid = req.user?.id;
        let userExists = await User.findById(userid);
        if (!userExists) {
            return response(res, 404, "User not found", null);
        }

        const { oldPass, newPass } = req.body;

        if (isEmpty(oldPass) || typeof oldPass !== "string") {
            return response(res, 400, "Current password (oldPass) is required", null);
        }
        if (isEmpty(newPass) || typeof newPass !== "string" || newPass.length < 6) {
            return response(res, 400, "New password (newPass) is required and must be at least 6 characters long", null);
        }

        const isMatch = await bcrypt.compare(oldPass, userExists.password);
        if (!isMatch) {
            return response(res, 400, "Incorrect current password", null);
        }

        const hashedPass = await bcrypt.hash(newPass, 10);
        userExists.password = hashedPass;
        await userExists.save();

        return response(res, 200, "Password changed successfully", null);
    } catch (error) {
        console.error("Error in updatePassword: ", error);
        return response(res, 500, "Internal server error at updatePassword", error.message || error);
    }
};

const updateStats = async (req, res) => {
    try {
        const userid = req.user?.id;
        let userExists = await User.findById(userid);
        if (!userExists) {
            return response(res, 404, "User not found", null);
        }

        const { age, gender, height, weight, activity_level, target, calc_mode } = req.body;

        const updatedAge = age !== undefined ? Number(age) : userExists.age;
        const updatedGender = gender !== undefined ? gender : userExists.gender;
        const updatedHeight = height !== undefined ? Number(height) : userExists.height;
        const updatedWeight = weight !== undefined ? Number(weight) : userExists.weight;
        const updatedActivity = activity_level !== undefined ? activity_level : userExists.activity_level;
        const updatedTarget = target !== undefined ? target : userExists.target;
        const updatedCalcMode = calc_mode !== undefined ? calc_mode : "mifflin";

        if (!isPositiveNumber(updatedAge)) {
            return response(res, 400, "Age must be a positive number", null);
        }
        if (!isPositiveNumber(updatedHeight)) {
            return response(res, 400, "Height must be a positive number", null);
        }
        if (!isPositiveNumber(updatedWeight)) {
            return response(res, 400, "Weight must be a positive number", null);
        }

        const validGenders = ["male", "female"];
        const validTargets = ["lose", "maintain", "gain"];
        const validActivityLevels = ["sedentary", "light", "moderate", "active", "heavy"];

        if (!isValidEnum(updatedGender, validGenders)) {
            return response(res, 400, `Gender must be one of: ${validGenders.join(", ")}`, null);
        }
        if (!isValidEnum(updatedTarget, validTargets)) {
            return response(res, 400, `Target must be one of: ${validTargets.join(", ")}`, null);
        }
        if (!isValidEnum(updatedActivity, validActivityLevels)) {
            return response(res, 400, `Activity level must be one of: ${validActivityLevels.join(", ")}`, null);
        }

        const dailyData = dailyCalculator(
            updatedAge,
            updatedGender,
            updatedHeight,
            updatedWeight,
            updatedActivity,
            updatedTarget,
            updatedCalcMode
        );

        userExists.age = updatedAge;
        userExists.gender = updatedGender;
        userExists.height = updatedHeight;
        userExists.weight = updatedWeight;
        userExists.activity_level = updatedActivity;
        userExists.target = updatedTarget;

        userExists.daily_calories = dailyData.daily_calories;
        userExists.daily_carbs = dailyData.daily_carbs;
        userExists.daily_fat = dailyData.daily_fat;
        userExists.daily_proteins = dailyData.daily_proteins;
        userExists.bmr = dailyData.bmr;
        userExists.tdee = dailyData.tdee;
        userExists.bmi = dailyData.bmi;

        await userExists.save();

        const updatedUser = userExists.toObject();
        delete updatedUser.password;

        return response(res, 200, "User stats updated successfully", updatedUser);
    } catch (error) {
        console.error("Error in updateStats: ", error);
        return response(res, 500, "Internal server error at updateStats", error.message || error);
    }
};

const updateCustomMacros = async (req, res) => {
    try {
        const userid = req.user?.id;
        let userExists = await User.findById(userid);
        if (!userExists) {
            return response(res, 404, "User not found", null);
        }

        const { daily_calories, daily_proteins, daily_carbs, daily_fat } = req.body;

        if (daily_calories === undefined && daily_proteins === undefined && daily_carbs === undefined && daily_fat === undefined) {
            return response(res, 400, "Please provide at least one macro target to update (daily_calories, daily_proteins, daily_carbs, daily_fat)", null);
        }

        if (daily_calories !== undefined && !isPositiveNumber(daily_calories)) {
            return response(res, 400, "Daily calories must be a positive number", null);
        }
        if (daily_proteins !== undefined && !isPositiveNumber(daily_proteins)) {
            return response(res, 400, "Daily proteins must be a positive number", null);
        }
        if (daily_carbs !== undefined && !isPositiveNumber(daily_carbs)) {
            return response(res, 400, "Daily carbs must be a positive number", null);
        }
        if (daily_fat !== undefined && !isPositiveNumber(daily_fat)) {
            return response(res, 400, "Daily fat must be a positive number", null);
        }

        if (daily_calories !== undefined) userExists.daily_calories = Number(daily_calories);
        if (daily_proteins !== undefined) userExists.daily_proteins = Number(daily_proteins);
        if (daily_carbs !== undefined) userExists.daily_carbs = Number(daily_carbs);
        if (daily_fat !== undefined) userExists.daily_fat = Number(daily_fat);

        await userExists.save();

        const updatedUser = userExists.toObject();
        delete updatedUser.password;

        return response(res, 200, "Custom macro targets updated successfully", updatedUser);
    } catch (error) {
        console.error("Error in updateCustomMacros: ", error);
        return response(res, 500, "Internal server error at updateCustomMacros", error.message || error);
    }
};

export {
    updateUserDetails,
    updatePassword,
    updateStats,
    updateCustomMacros
};
