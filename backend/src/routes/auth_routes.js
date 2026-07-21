import { Router } from "express";
import response from "../utils/responseHandler.js";
import { signup, login } from "../controller/auth_controller.js";
const router = Router();

router.get("/", (req, res) => {
    return response(res, 200, "Root Auth Ready", null);
})
router.post("/login", login);
router.post("/signup", signup);


export default router;