import { Router } from "express";
import response from "../utils/responseHandler.js";
const router = Router();

router.get("/", (req, res) => {
    return response(res, 200, "base route food is working", null);
})

export default router;