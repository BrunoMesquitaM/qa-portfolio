// 10 - Checks + Thresholds (validations with pass/fail criteria)
import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "https://quickpizza.grafana.com";

export const options = {
  stages: [
    { duration: "10s", target: 3 },
    { duration: "20s", target: 3 },
    { duration: "10s", target: 0 },
  ],
  thresholds: {
    checks: ["rate>0.95"],
    http_req_duration: ["p(95)<2000", "avg<1000"],
    http_req_failed: ["rate<0.01"],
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

  check(res, {
    "status is 200": (r) => r.status === 200,
    "pizza name is not empty": (r) => r.json("pizza.name").length > 0,
    "has valid ingredients": (r) => r.json("pizza.ingredients").length >= 2,
    "calories within limit": (r) => r.json("calories") <= 500,
    "response time < 1500ms": (r) => r.timings.duration < 1500,
  });

  sleep(1);
}
