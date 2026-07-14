// 14 - Modularization (reusable functions)
import { check, sleep } from "k6";
import { generatePizza } from "../lib/pizza-client.js";
import { validatePizzaResponse, validateCalories } from "../lib/assertions.js";

const BASE_URL = __ENV.BASE_URL || "https://quickpizza.grafana.com";

export const options = {
  vus: 3,
  duration: "15s",
};

export default function () {
  const restrictions = {
    maxCaloriesPerSlice: 500,
    mustBeVegetarian: false,
    excludedIngredients: ["pepperoni"],
    excludedTools: ["knife"],
    maxNumberOfToppings: 6,
    minNumberOfToppings: 2,
  };

  const res = generatePizza(BASE_URL, restrictions);

  check(res, {
    "pizza generated successfully": (r) => r.status === 200,
    "pizza data is valid": (r) => validatePizzaResponse(r),
    "calories within limit": (r) => validateCalories(r, 500),
  });

  sleep(1);
}
