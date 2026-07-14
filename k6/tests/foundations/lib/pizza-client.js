import http from "k6/http";

export function generatePizza(baseUrl, restrictions) {
  return http.post(`${baseUrl}/api/pizza`, JSON.stringify(restrictions), {
    headers: {
      "Content-Type": "application/json",
      Authorization: "token abcdef0123456789",
    },
  });
}
