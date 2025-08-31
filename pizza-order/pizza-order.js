/// <reference path="./global.d.ts" />
//
// @ts-check

/**
 * Determine the price of the pizza given the pizza and optional extras
 *
 * @param {Pizza} pizza name of the pizza to be made
 * @param {Extra[]} extras list of extras
 *
 * @returns {number} the price of the pizza
 */
export function pizzaPrice(pizza, ...extras) {
  const basePrices = {
    'Margherita': 7,
    'Caprese': 9,
    'Formaggio': 10,
  }

  const extraPrices = {
    'ExtraSauce': 1,
    'ExtraToppings': 2,
  }

  const computeExtras = (toppings, prev = 0) => {
    if (toppings.length === 0) return prev;

    prev += extraPrices[toppings.shift()]

    return computeExtras(toppings, prev)
  }

  return basePrices[pizza] + computeExtras(extras);
}

/**
 * Calculate the price of the total order, given individual orders
 *
 * (HINT: For this exercise, you can take a look at the supplied "global.d.ts" file
 * for a more info about the type definitions used)
 *
 * @param {PizzaOrder[]} pizzaOrders a list of pizza orders
 * @returns {number} the price of the total order
 */
export function orderPrice(pizzaOrders) {
  const computeOrders = (orders, total = 0) => {
    if (orders.length === 0) return total;

    const order = orders.shift();
    total += pizzaPrice(order.pizza, ...order.extras)

    return computeOrders(orders, total)
  }

  return computeOrders(pizzaOrders)
}
