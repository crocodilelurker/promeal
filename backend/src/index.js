import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import response from "./utils/responseHandler.js";
import authRouter from "./routes/auth_routes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;

await connectDb();
app.use(express.json());
app.use("/auth", authRouter);
app.get("/", (req, res) => {
    return response(res, 200, "Root", null);
})

app.listen(PORT, () => {
    console.log(`Server is running on port : http://localhost:${PORT}`)
})