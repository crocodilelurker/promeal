import { Router } from "express";
import response from "../utils/responseHandler.js";
import { updatePassword, updateUserDetails, updateStats, updateCustomMacros } from "../controller/user_controller.js";
import checkAuthStatus from "../middlware/auth_mid.js";
const router = Router();

router.get("/", (req, res) => {
    return response(res, 200, "User Route Root Ready", null);
});
router.patch("/details", checkAuthStatus, updateUserDetails);
router.patch("/password", checkAuthStatus, updatePassword);
router.patch("/stats", checkAuthStatus, updateStats);
router.patch("/macros", checkAuthStatus, updateCustomMacros);
export default router;