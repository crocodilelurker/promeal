import { Router } from "express";
import response from "../utils/responseHandler.js";
const router = Router();

router.get("/", (req, res) => {
    return response(res, 200, "User Route Root Ready", null)
})

export default router;