export function validatePizzaResponse(res) {
  if (res.status !== 200) return false;
  const body = res.json();
  return body.pizza && body.pizza.name && body.pizza.ingredients && body.pizza.ingredients.length > 0;
}

export function validateCalories(res, maxCalories) {
  if (res.status !== 200) return false;
  return res.json("calories") <= maxCalories;
}
