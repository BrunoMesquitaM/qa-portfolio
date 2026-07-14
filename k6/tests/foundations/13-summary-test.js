// 13 - Summary (custom end-of-test report handler)
import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "https://quickpizza.grafana.com";

export const options = {
  vus: 5,
  duration: "10s",
};

export function handleSummary(data) {
  const metrics = {
    avg_duration: data.metrics.http_req_duration.values.avg.toFixed(2) + "ms",
    p95_duration: data.metrics.http_req_duration.values["p(95)"].toFixed(2) + "ms",
    max_duration: data.metrics.http_req_duration.values.max.toFixed(2) + "ms",
    total_requests: data.metrics.http_reqs.values.count,
    fail_rate: (data.metrics.http_req_failed.values.rate * 100).toFixed(2) + "%",
  };

  const summary = {
    timestamp: new Date().toISOString(),
    test_type: "QuickPizza Custom Summary",
    metrics,
  };

  return {
    "stdout": JSON.stringify(summary, null, 2),
    "summary.json": JSON.stringify(summary, null, 2),
  };
}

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

  sleep(1);
}
