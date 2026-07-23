import mongoose from "mongoose";
const report_schema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        default: "New Report"
    },
    date: {
        type: Date,
        default: () => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            return today;
        },
        required: true
    },
    userReport:
    {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    report: {
        type: String,
        default: "Empty Report"
    },
    suggestion: {
        type: String,
        default: "No suggestions"
    },
    report_type: {
        type: String,
        required: true,
        enum: ["daily", "user", "monthly"],
        default: "user"
    }
})
const Report = mongoose.model("Report", report_schema);
export default Report;
