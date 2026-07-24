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
    age: {
        type: Number,
        required: true,
        default: 18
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
    height: {
        type: Number,
        required: true,
        default: 175
    },
    target: {
        type: String,
        enum: ["lose", "maintain", "gain"]
    },
    activity_level: {
        type: String,
        enum: ["sedentary", "light", "moderate", "active", "heavy"]
    },
    bmi: {
        type: Number,
        required: true
    },
    bmr: {
        type: Number,
        required: true
    },
    tdee: {
        type: Number,
        required: true
    },
    daily_carbs: {
        type: Number,
        required: true
    },
    daily_proteins: {
        type: Number,
        required: true
    },
    daily_fat: {
        type: Number,
        required: true
    },
    daily_calories: {
        type: Number,
        required: true
    },
    diet_type: {
        type: String,
        enum: ["veg", "non-veg"],
        required: true,
        default: "veg"
    },
    today_calories: {
        type: Number,
        default: 0
    },
    today_carbs: {
        type: Number,
        default: 0
    },
    today_fat: {
        type: Number,
        default: 0
    },
    today_proteins: {
        type: Number,
        default: 0
    },
    today_logged: {
        type: Number,
        default: 0
    },
    logged_food_id: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Food"
        }
    ]
}, {
    timestamps: true
})

const User = mongoose.model("User", user_schema);
export default User;