const dailyCalculator = (age, gender, height, weight, activity_level, target, calc_mode) => {
    let daily_calories = 0;
    let daily_carbs = 0;
    let daily_fat = 0;
    let daily_proteins = 0;


    let bmr = 0;
    let tdee = 0;
    let bmi = 0;
    bmi = (weight * 1.0) / ((height / 100.0) * (height / 100.0));
    let af = 0;

    if (activity_level == "sedentary")
        af = 1.2;
    else if (activity_level == "light")
        af = 1.375;
    else if (activity_level == "moderate")
        af = 1.55;
    else if (activity_level == "active")
        af = 1.725;
    else
        af = 1.9;
    // calculation 
    if (calc_mode == "mifflin") {
        if (gender == "male") {
            bmr = 10 * weight + 6.25 * height - 5 * age + 5;
        }
        else {
            bmr = 10 * weight + 6.25 * height - 5 * age - 161;
        }

    }
    else if (calc_mode == "harris") {
        if (gender == "male") {
            bmr = 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
        }
        else {
            bmr = 447.593 + 9.247 * weight + 3.098 * height - 4.330 * age;
        }
    }
    else {
        if (gender == "male") {
            if (age <= 30) {
                bmr = 15.3 * weight + 679;
            }
            else if (age <= 60) {
                bmr = 11.6 * weight + 879;
            }
            else {
                bmr = 13.5 * weight + 487;
            }
        }
    }
    tdee = bmr * af * 1.0;
    if (target == "lose")
        daily_calories = tdee - 0.2 * tdee;
    else if (target == "maintain")
        daily_calories = tdee;
    else
        daily_calories = tdee + 0.2 * tdee;

    daily_fat = 0.25 * daily_calories;
    daily_fat = daily_fat / 9.0;
    daily_proteins = weight * 2;
    daily_carbs = daily_calories - daily_fat * 9.0 - daily_proteins * 4.1;
    daily_carbs /= 4.0;
    const payload = {
        daily_calories,
        daily_carbs,
        daily_fat,
        daily_proteins,
        bmr,
        tdee,
        bmi
    }
    return payload;
}

export default dailyCalculator;


/** 
 * {
  "name": "user1",
  "age": 19,
  "email": "user1@user.com",
  "phone": "9876543210",
  "password": "user123",
  "gender": "male",
  "weight": 90,
  "height": 178,
  "target": "lose",
  "activity_level": "moderate",
  "calc_mode": "mifflin"
} 
  sample test json
 */