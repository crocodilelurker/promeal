import { Router } from "express";
import response from "../utils/responseHandler.js";
import { userReport } from "../controller/ai_controller.js";
import checkAuthStatus from "../middlware/auth_mid.js";

const router = Router();

router.get("/", (req, res) => {
    return response(res, 200, "Base AI Route Ready", null);
});
router.post("/user-report", checkAuthStatus, userReport);

export default router;