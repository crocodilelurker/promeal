import Food from "../models/food_model.js";
import User from "../models/user_model.js";
import { macroCalculator } from "../utils/foodCalculator.js";
import response from "../utils/responseHandler.js";
import { isEmpty, isValidObjectId } from "../utils/validator.js";

const logFoodforUser = async (req, res) => {
    try {
        const { name, quantity, protein, carbs, fat, calories } = req.body;

        if (isEmpty(name) || typeof name !== "string") {
            return response(res, 400, "Food name is required and must be text", null);
        }
        if (isEmpty(quantity)) {
            return response(res, 400, "Food quantity is required", null);
        }

        const userid = req.user?.id;
        if (!userid) {
            return response(res, 401, "Unauthorized user", null);
        }

        const calculated = await macroCalculator(name, quantity);

        const finalProtein = Number(protein) >= 0 ? Number(protein) : (calculated.protein || 0);
        const finalCarbs = Number(carbs) >= 0 ? Number(carbs) : (calculated.carbs || 0);
        const finalFat = Number(fat) >= 0 ? Number(fat) : (calculated.fat || 0);
        const finalCalories = Number(calories) >= 0 ? Number(calories) : (calculated.calories || 0);

        const food = await Food.create({
            name: name.trim(),
            quantity: String(quantity).trim(),
            protein: finalProtein,
            carbs: finalCarbs,
            fat: finalFat,
            calories: finalCalories,
            userEaten: userid
        });

        const userExists = await User.findById(userid);
        if (userExists) {
            userExists.today_logged += 1;
            userExists.today_calories += finalCalories;
            userExists.today_carbs += finalCarbs;
            userExists.today_fat += finalFat;
            userExists.today_proteins += finalProtein;
            userExists.logged_food_id.push(food._id);
            await userExists.save();
        }

        return response(res, 201, "Food logged successfully", food);
    } catch (error) {
        console.error("Error in logFoodforUser: ", error);
        return response(res, 500, "Internal server error at food controller", error.message || error);
    }
};

const getFoodById = async (req, res) => {
    try {
        const foodId = req.params.id;
        if (!isValidObjectId(foodId)) {
            return response(res, 400, "Invalid Food ID format", null);
        }

        const foodExists = await Food.findById(foodId);
        if (!foodExists) {
            return response(res, 404, "Food entry not found", null);
        }

        return response(res, 200, "Food fetched successfully", foodExists);
    } catch (error) {
        console.error("Error in getFoodById: ", error);
        return response(res, 500, "Internal server error at getFoodById", error.message || error);
    }
};

const deleteFood = async (req, res) => {
    try {
        const foodId = req.params.id;
        if (!isValidObjectId(foodId)) {
            return response(res, 400, "Invalid Food ID format", null);
        }

        const food = await Food.findById(foodId);
        if (!food) {
            return response(res, 404, "Food entry not found", null);
        }

        const userid = req.user?.id;
        if (!food.userEaten.equals(userid)) {
            return response(res, 403, "Forbidden: Cannot delete food logged by another user", null);
        }

        await Food.findByIdAndDelete(foodId);

        const user = await User.findById(userid);
        if (user) {
            user.today_logged = Math.max(0, user.today_logged - 1);
            user.today_calories = Math.max(0, user.today_calories - (food.calories || 0));
            user.today_carbs = Math.max(0, user.today_carbs - (food.carbs || 0));
            user.today_fat = Math.max(0, user.today_fat - (food.fat || 0));
            user.today_proteins = Math.max(0, user.today_proteins - (food.protein || 0));
            user.logged_food_id = user.logged_food_id.filter((id) => id.toString() !== foodId);
            await user.save();
        }

        return response(res, 200, "Food deleted successfully", null);
    } catch (error) {
        console.error("Error in deleteFood: ", error);
        return response(res, 500, "Internal server error at deleteFood", error.message || error);
    }
};

export {
    logFoodforUser,
    getFoodById,
    deleteFood
};