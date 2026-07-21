import mongoose from "mongoose";
const food_schema = new mongoose.Schema({

});

const Food = mongoose.Model("Food", food_schema);
export default Food;