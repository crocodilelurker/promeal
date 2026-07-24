import User from "../models/user_model.js";
import Daily from "../models/daily_model.js";
import Report from "../models/report_model.js";

export const dailyLogger = async () => {
    try {
        const users = await User.find({
            today_logged: { $gt: 0 }
        });

        for (const user of users) {
            // 1. Generate a daily report
            const report = await Report.create({
                name: `Daily Report for ${user.name}`,
                userReport: user._id,
                report: `User logged ${user.today_logged} meals today. Total Calories: ${user.today_calories} kcal (Target: ${user.daily_calories} kcal).`,
                suggestion: user.today_calories > user.daily_calories ? "You exceeded your daily calorie target." : "Good job staying within your target!",
                report_type: "daily"
            });

            // 2. Log to Daily model
            await Daily.create({
                user: user._id,
                daily_report: report._id,
                foods: user.logged_food_id,
                calories: user.today_calories,
                fat: user.today_fat,
                proteins: user.today_proteins,
                carbs: user.today_carbs
            });

            // 3. Reset user's daily values
            user.today_logged = 0;
            user.today_calories = 0;
            user.today_carbs = 0;
            user.today_fat = 0;
            user.today_proteins = 0;
            user.logged_food_id = [];
            await user.save();
        }
    } catch (error) {
        console.error("Error in dailyLogger cron task: ", error);
    }
};