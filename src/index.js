import { validateType } from "./utils/utils.js";

try {
    validateType(NaN, "number", "Movement.value");
} catch (error) {
    console.log(error);
}