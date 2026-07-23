import mongoose from "mongoose";
const food_schema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    quantity: {
        type: String,
        required: true,
        trim: true
    },
    protein: {
        type: Number,
        required: true,
        default: 0
    },
    fat: {
        type: Number,
        required: true,
        default: 0
    },
    carbs: {
        type: Number,
        required: true,
        default: 0
    },
    calories: {
        type: Number,
        default: 0,
        required: true
    },
    logDate: {
        type: Date,
        default: () => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            return today;
        },
        required: true
    },
    userEaten: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {
    timestamps: true
});
//this is for storing individual foods 

const Food = mongoose.model("Food", food_schema);
export default Food;