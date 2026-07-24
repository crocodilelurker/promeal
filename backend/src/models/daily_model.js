import mongoose from "mongoose";

const daily_schema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    date: {
        type: Date,
        default: () => {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            yesterday.setHours(0, 0, 0, 0);
            return yesterday;
        }
    },
    daily_report: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Report"
    },
    foods: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Food"
    }],
    calories: {
        type: Number,
        default: 0
    },
    fat: {
        type: Number,
        default: 0
    },
    proteins: {
        type: Number,
        default: 0
    },
    carbs: {
        type: Number,
        default: 0
    }
}, { timestamps: true }
);
const Daily = mongoose.model("Daily", daily_schema);
export default Daily;