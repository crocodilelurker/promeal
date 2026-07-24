import mongoose from "mongoose";

export const isEmpty = (value) => {
    if (value === undefined || value === null) return true;
    if (typeof value === "string" && value.trim() === "") return true;
    return false;
};

export const isValidEmail = (email) => {
    if (typeof email !== "string") return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
};

export const isNumber = (value) => {
    if (typeof value === "number") return !isNaN(value);
    if (typeof value === "string" && value.trim() !== "") {
        return !isNaN(Number(value));
    }
    return false;
};

export const isPositiveNumber = (value) => {
    return isNumber(value) && Number(value) > 0;
};

export const isNonNegativeNumber = (value) => {
    return isNumber(value) && Number(value) >= 0;
};

export const isValidObjectId = (id) => {
    if (!id || typeof id !== "string") return false;
    return mongoose.Types.ObjectId.isValid(id);
};

export const isValidEnum = (value, allowedValues) => {
    return allowedValues.includes(value);
};
