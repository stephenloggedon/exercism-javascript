// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Calculates the total bird count.
 *
 * @param {number[]} birdsPerDay
 * @returns {number} total bird count
 */
export function totalBirdCount(birdsPerDay) {
  return sum(Array.from(birdsPerDay));
}

/**
 * Calculates the total number of birds seen in a specific week.
 *
 * @param {number[]} birdsPerDay
 * @param {number} week
 * @returns {number} birds counted in the given week
 */
export function birdsInWeek(birdsPerDay, week) {
  const endIdx = (7 * week) - 1;
  const weekSightings = Array.from(birdsPerDay).slice(endIdx - 6, endIdx + 1)

  return sum(weekSightings);
}

/**
 * Fixes the counting mistake by increasing the bird count
 * by one for every second day.
 *
 * @param {number[]} birdsPerDay
 * @returns {void} should not return anything
 */
export function fixBirdCountLog(birdsPerDay) {
  const corrected = Array.from(birdsPerDay).map((curr, idx) => idx % 2 === 0 ? curr + 1 : curr);

  Object.assign(birdsPerDay, corrected);
}

const sum = (range) => range.reduce((acc, curr) => acc += curr, 0);
