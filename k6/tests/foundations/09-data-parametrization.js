// 09 - Data Parametrization (use external JSON data)
import http from "k6/http";
import { check, sleep } from "k6";
import { SharedArray } from "k6/data";
import { randomItem } from "https://jslib.k6.io/k6-utils/1.2.0/index.js";

const BASE_URL = __ENV.BASE_URL || "https://quickpizza.grafana.com";

const restrictionsList = new SharedArray("pizza restrictions", function () {
  return JSON.parse(open("../data/pizza-restrictions.json"));
});

export const options = {
  vus: 5,
  duration: "30s",
};

export default function () {
  const restrictions = randomItem(restrictionsList);

  const res = http.post(`${BASE_URL}/api/pizza`, JSON.stringify(restrictions), {
    headers: {
      "Content-Type": "application/json",
      Authorization: "token abcdef0123456789",
    },
  });

  check(res, {
    "status 200": (r) => r.status === 200,
    "pizza generated": (r) => r.json("pizza.name") !== undefined,
  });

  sleep(1);
}
