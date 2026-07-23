import Food from "../models/food_model.js";
import { macroCalculator } from "../utils/foodCalculator.js";
import response from "../utils/responseHandler.js";
const logFoodforUser = async (req, res) => {
    try {
        const { name, quantity } = req.body;
        if (!name || !quantity)
            return response(res, 400, "need all fields", null);
        const payload = await macroCalculator(name, quantity);
        const food = await Food.create({
            name,
            quantity,
            protein: payload.protein,
            carbs: payload.carbs,
            fat: payload.fat,
            calories: payload.calories,
            userEaten: req.user.id
        });
        return response(res, 201, "Created Successfully Food", food);
    }
    catch (error) {
        console.error("error: ", error);
        return response(res, 500, "ise", null)
    }

}
const getFoodById = async (req, res) => {
    try {
        const foodId = req.params.id;
        const foodExists = await Food.findById({
            foodId
        });
        return response(res, 200, "Food Fetched Successfully", foodExists);
    } catch (error) {
        console.error("error: ", error);
        return response(res, 500, "ise", null)
    }
}
const deleteFood = async (req, res) => {
    try {
        const foodId = req.params.id;
        const foodExists = await Food.findById({
            foodId
        });
    } catch (error) {
        console.error("error: ", error);
        return response(res, 500, "ise", null)
    }

}
export {
    logFoodforUser,
    getFoodById,
    deleteFood
}