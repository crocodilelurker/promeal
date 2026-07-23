import { Router } from "express"
import response from "../utils/responseHandler.js";
import { generateReport } from "../controller/ai_controller.js";
const router = Router();

router.get("/", (req, res) => {
    return response(res, 200, "Base AI Route Ready", null);
})

export default router;