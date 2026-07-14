// 08 - Custom Metrics (track specific business metrics)
import http from "k6/http";
import { check, sleep } from "k6";
import { Trend, Rate, Counter } from "k6/metrics";

const BASE_URL = __ENV.BASE_URL || "https://quickpizza.grafana.com";

const pizzaCalories = new Trend("pizza_calories");
const pizzaIngredients = new Trend("pizza_ingredients_count");
const vegetarianRate = new Rate("pizza_vegetarian_rate");
const totalPizzas = new Counter("pizza_total_generated");

export const options = {
  vus: 5,
  duration: "30s",
  thresholds: {
    pizza_calories: ["max<600"],
    pizza_vegetarian_rate: ["rate>0.3"],
  },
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

  const res = http.post(`${BASE_URL}/api/pizza`, JSON.stringify(restrictions), {
    headers: {
      "Content-Type": "application/json",
      Authorization: "token abcdef0123456789",
    },
  });

  if (res.status === 200) {
    const body = res.json();
    pizzaCalories.add(body.calories);
    pizzaIngredients.add(body.pizza.ingredients.length);
    vegetarianRate.add(body.vegetarian);
    totalPizzas.add(1);

    check(res, {
      "calories < 550": () => body.calories <= 500,
    });
  }

  sleep(1);
}
