import Food from "../models/food_model.js";
import response from "../utils/responseHandler";

const checkFoodStatus = async (req, res, next) => {
    const foodId = req.params.id;
    //check food Exists or not 
    const foodExists = await Food.findById(foodId);
    if (!foodExists)
        return response(res, 400, "Food doesnt exist", null);
    //check is it users food or not 
    const userid = req.user.id;
    if (!foodExists.userEaten.equals(userid))
        return response(res, 403, "Unauthorized food ", null);
    //all checks done
    next();

}
export default checkFoodStatus;