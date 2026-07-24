const dailyCalculator = (age, gender, height, weight, activity_level, target, calc_mode) => {
    const numAge = Number(age) || 0;
    const numHeight = Number(height) || 0;
    const numWeight = Number(weight) || 0;

    let bmr = 0;
    let tdee = 0;
    let bmi = (numHeight > 0) ? (numWeight / ((numHeight / 100.0) ** 2)) : 0;
    let af = 1.2;

    if (activity_level === "sedentary") af = 1.2;
    else if (activity_level === "light") af = 1.375;
    else if (activity_level === "moderate") af = 1.55;
    else if (activity_level === "active") af = 1.725;
    else if (activity_level === "heavy") af = 1.9;

    if (calc_mode === "mifflin") {
        if (gender === "male") {
            bmr = 10 * numWeight + 6.25 * numHeight - 5 * numAge + 5;
        } else {
            bmr = 10 * numWeight + 6.25 * numHeight - 5 * numAge - 161;
        }
    } else if (calc_mode === "harris") {
        if (gender === "male") {
            bmr = 88.362 + 13.397 * numWeight + 4.799 * numHeight - 5.677 * numAge;
        } else {
            bmr = 447.593 + 9.247 * numWeight + 3.098 * numHeight - 4.330 * numAge;
        }
    } else { // WHO formula
        if (gender === "male") {
            if (numAge <= 30) bmr = 15.3 * numWeight + 679;
            else if (numAge <= 60) bmr = 11.6 * numWeight + 879;
            else bmr = 13.5 * numWeight + 487;
        } else {
            if (numAge <= 30) bmr = 14.7 * numWeight + 496;
            else if (numAge <= 60) bmr = 8.7 * numWeight + 829;
            else bmr = 10.5 * numWeight + 596;
        }
    }

    tdee = bmr * af;

    let daily_calories = tdee;
    if (target === "lose") daily_calories = tdee - 0.2 * tdee;
    else if (target === "gain") daily_calories = tdee + 0.2 * tdee;

    let daily_fat = (0.25 * daily_calories) / 9.0;
    let daily_proteins = numWeight * 2;
    let daily_carbs = (daily_calories - (daily_fat * 9.0) - (daily_proteins * 4.1)) / 4.0;

    return {
        daily_calories: Math.round(daily_calories * 100) / 100,
        daily_carbs: Math.round(daily_carbs * 100) / 100,
        daily_fat: Math.round(daily_fat * 100) / 100,
        daily_proteins: Math.round(daily_proteins * 100) / 100,
        bmr: Math.round(bmr * 100) / 100,
        tdee: Math.round(tdee * 100) / 100,
        bmi: Math.round(bmi * 100) / 100
    };
};

export default dailyCalculator;