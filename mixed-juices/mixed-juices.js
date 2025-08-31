// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
  return {
    'Pure Strawberry Joy': 0.5,
    'Energizer': 1.5,
    'Green Garden': 1.5,
    'Tropical Island': 3,
    'All or Nothing': 5,
  }[name] ?? 2.5
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
  if (wedgesNeeded < 1) {
    return 0
  }

  const wedgeYield = {
    'small': 6,
    'medium': 8,
    'large': 10,
  }

  let wedgesProduced = 0
  const lastIdx = limes.findIndex((lime) => {
    wedgesProduced += wedgeYield[lime]
    return wedgesProduced >= wedgesNeeded;
  })

  return lastIdx === -1 ? limes.length : lastIdx + 1;
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
  let count = 0;
  while (timeLeft > 0) {
    const timeNeeded = timeToMixJuice(orders[count]);

    if ((timeLeft -= timeNeeded) > 0) count += 1
  }

  return orders.slice(count + 1)
}
