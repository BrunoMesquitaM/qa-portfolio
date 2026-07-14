// 15 - GraphQL Style Query (using GET endpoint)
import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "https://quickpizza.grafana.com";

export const options = {
  vus: 3,
  duration: "15s",
  thresholds: {
    http_req_duration: ["p(95)<2000"],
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
    "response has pizza": (r) => r.json("pizza") !== undefined,
  });

  sleep(1);
}
