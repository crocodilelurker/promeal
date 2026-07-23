import { Router } from "express";
import response from "../utils/responseHandler.js";
import checkFoodStatus from "../middlware/food_mid.js";
import { logFoodforUser, getFoodById, deleteFood } from "../controller/food_controller.js";
import checkAuthStatus from "../middlware/auth_mid.js";
const router = Router();

router.get("/", (req, res) => {
    return response(res, 200, "base route food is working", null);
})
router.post("/log", checkAuthStatus, logFoodforUser);
router.get("/food/:id", checkAuthStatus, checkFoodStatus, getFoodById);
router.delete("/food/:id", checkAuthStatus, checkFoodStatus, deleteFood);

export default router;