import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import response from "./utils/responseHandler.js";
import authRouter from "./routes/auth_routes.js";
import foodRouter from "./routes/food_routes.js";
import userRouter from "./routes/user_routes.js";
import aiRouter from "./routes/ai_routes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;

await connectDb();
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/food", foodRouter);
app.use("/api/user", userRouter);
app.use("/api/ai", aiRouter);

app.get("/", (req, res) => {
    return response(res, 200, "Root", null);
})

app.listen(PORT, () => {
    console.log(`Server is running on port : http://localhost:${PORT}`)
})