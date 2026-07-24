import Food from "../models/food_model.js";
import response from "../utils/responseHandler.js";
import { isValidObjectId } from "../utils/validator.js";

const checkFoodStatus = async (req, res, next) => {
    try {
        const foodId = req.params.id;
        if (!isValidObjectId(foodId)) {
            return response(res, 400, "Invalid Food ID format", null);
        }

        const foodExists = await Food.findById(foodId);
        if (!foodExists) {
            return response(res, 404, "Food does not exist", null);
        }

        const userid = req.user?.id;
        if (!userid) {
            return response(res, 401, "Unauthorized: User info missing", null);
        }

        if (!foodExists.userEaten.equals(userid)) {
            return response(res, 403, "Forbidden: You are not authorized to access this food entry", null);
        }

        req.food = foodExists;
        next();
    } catch (error) {
        console.error("error in checkFoodStatus: ", error);
        return response(res, 500, "Internal server error at checkFoodStatus", null);
    }
};

export default checkFoodStatus;