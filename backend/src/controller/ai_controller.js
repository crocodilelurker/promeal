import User from "../models/user_model.js";
import Report from "../models/report_model.js";
import { userReportFunction } from "../utils/aiResponse.js";
import response from "../utils/responseHandler.js";
const userReport = async (req, res) => {
    try {
        //fetch user 
        const user = await User.findById(userid);
        const vegeterian = (user.diet_type == "veg") ? "true" : "false";
        const aicontext = {
            gender: user.gender,
            age: user.gender,
            height: user.height,
            weight: user.weight,
            target: user.target,
            acitvity_level: user.activity_level,
            bmi: user.bmi,
            bmr: user.bmr,
            tdee: user.tdee,
            target_carbs: user.daily_carbs,
            target_proteins: user.daily_proteins,
            target_fat: user.daily_fat,
            target_calories: user.daily_calories,
            vegeterian,
            today_carbs: user.today_carbs,
            today_calories: user.today_calories,
            today_fat: user.today_fat,
            today_proteins: user.today_proteins
        }
        // i will get report and suggestion and i need to push it into report model and return the id 

        const reply = await userReportFunction(aicontext);
        // got reply
        // need to upload the AI report
        const report = await Report.create({
            name: user.name,
            userReport: userid,
            report: reply.report,
            suggestion: reply.suggestion,
            report_type: "user"
        });
        return response(res, 201, "Report generated success", report);
    } catch (error) {
        console.error("Error in generateReport: ", error);
        return response(res, 500, "Internal server error at generateReport", error.message || error);
    }
};

export {
    userReport
};