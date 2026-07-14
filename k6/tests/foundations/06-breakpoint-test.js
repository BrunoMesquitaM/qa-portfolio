// 06 - Breakpoint Test (find system limits)
import http from "k6/http";
import { check } from "k6";

const BASE_URL = __ENV.BASE_URL || "https://quickpizza.grafana.com";

export const options = {
  executor: "ramping-arrival-rate",
  stages: [
    { duration: "2m", target: 10 },
    { duration: "2m", target: 30 },
    { duration: "2m", target: 60 },
    { duration: "2m", target: 100 },
    { duration: "1m", target: 0 },
  ],
  preAllocatedVUs: 50,
  maxVUs: 100,
  thresholds: {
    http_req_failed: ["rate<0.10"],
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
    "status 200": (r) => r.status === 200,
  });
}
