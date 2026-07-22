import { Router } from "express";
import response from "../utils/responseHandler.js";
import { signup, login } from "../controller/auth_controller.js";
import checkAuthStatus from "../middlware/auth_mid.js";
const router = Router();

router.get("/", (req, res) => {
    return response(res, 200, "Root Auth Ready", null);
})
router.post("/login", login);
router.post("/signup", signup);
router.get("/protected", checkAuthStatus, (req, res) => {
    return response(res, 200, "Protected Route is healthy", null);
})


export default router;