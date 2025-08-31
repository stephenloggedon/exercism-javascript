// @ts-check

/**
 * Calculates the sum of the two input arrays.
 *
 * @param {number[]} array1
 * @param {number[]} array2
 * @returns {number} sum of the two arrays
 */
export function twoSum(array1, array2) {
  const n1 = array1.reduce((acc, curr) => acc += String(curr), '')
  const n2 = array2.reduce((acc, curr) => acc += String(curr), '')

  return Number(n1) + Number(n2);
}

/**
 * Checks whether a number is a palindrome.
 *
 * @param {number} value
 * @returns {boolean} whether the number is a palindrome or not
 */
export function luckyNumber(value) {
  const arr1 = [...String(value)]
  const arr2 = [...String(value)].reverse()

  return arr1.toString() === arr2.toString();
}

/**
 * Determines the error message that should be shown to the user
 * for the given input value.
 *
 * @param {string|null|undefined} input
 * @returns {string} error message
 */
export function errorMessage(input) {
  if (!input) {
    return 'Required field'
  }

  if (!Number(input)) {
    return 'Must be a number besides 0'
  }

  return ''
}
