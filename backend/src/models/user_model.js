import mongoose from "mongoose";
const user_schema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        default: "",
        trim: true
    },
    email: {
        type: String,
        required: true,
        default: "",
        trim: true
    },
    phone: {
        type: String,
        required: true,
        default: "",
        trim: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    gender: {
        type: String,
        enum: ["male", "female"],
        required: true
    },
    weight: {
        type: Number,
        required: true
    },
    target: {
        type: String,
        enum: ["lose", "maintain", "gain"]
    },
    activity_level: {
        type: String,
        enum: ["sedentary", "light", "heavy"]
    },
    bmi: {
        type: Number,
        required: true
    }
})

const User = mongoose.model("User", user_schema);
export default User;