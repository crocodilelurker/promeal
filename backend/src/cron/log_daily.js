import cron from "node-cron";
import { dailyLogger } from "../utils/dailyLogger.js";
export function logDailyFood() {
    cron.schedule("0 0 * * *", dailyLogger);
}