// 11 - Lifecycle (setup, teardown, and tags)
import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "https://quickpizza.grafana.com";

export const options = {
  vus: 3,
  duration: "15s",
};

export function setup() {
  console.log("=== SETUP: Verifying API is reachable ===");
  const res = http.post(`${BASE_URL}/api/pizza`,
    JSON.stringify({ maxCaloriesPerSlice: 500, mustBeVegetarian: false, excludedIngredients: [], excludedTools: [], maxNumberOfToppings: 6, minNumberOfToppings: 2 }),
    { headers: { "Content-Type": "application/json", Authorization: "token abcdef0123456789" } }
  );
  check(res, { "setup: API is reachable": (r) => r.status === 200 });
  return { apiHealthy: res.status === 200 };
}

export default function (data) {
  if (!data.apiHealthy) {
    console.warn("API not healthy, skipping iteration");
    return;
  }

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
    tags: { pizza_type: "custom" },
  });

  check(res, {
    "status 200": (r) => r.status === 200,
  });

  sleep(1);
}

export function teardown(data) {
  console.log(`=== TEARDOWN: API was healthy: ${data.apiHealthy} ===`);
  console.log(`Total iterations: ${__ITER}`);
}
