/**
 * Examine the given object
 * @param {Object} object
 */
function checkObject(object) {
  console.log("checking object...");
  console.log("Object:", object);
  console.log("Object type:", typeof object);
  console.log("Object keys:", Object.keys(object));
  console.log("Object property example:", object[0]);
}

/**
 * Capitalize a string
 * @param {string} str string
 * @returns {string} capitalized string
 */
const capitalize = (str) => {
  if (str.length == 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Pad given string to a given length
 * @param {string} str string to be padded
 * @param {number} maxLength max length after padding
 * @param {boolean} prefixPadding prefix padding to string if true, otherwise
 *  suffix padding to string
 * @param {string} padding the string as padding, default " "
 * @returns Padded string with the given max length
 */
const padStr = (str, maxLength, prefixPadding = false, padding = " ") => {
  let padRepeat = maxLength - str.length;
  if (padRepeat <= 0) return str;
  if (prefixPadding) return padding.repeat(padRepeat) + str;
  return str + padding.repeat(padRepeat);
};

/**
 * Convert a number to thousands (e.g. 1200 -> 1.2)
 * @param {number} num
 * @param {number} numOfDecimalPlaces
 * @returns {number} the given number in thousands
 */
const convertNumToThousands = (num, numOfDecimalPlaces) => {
  return roundTo(num / 1000, numOfDecimalPlaces);
};

/**
 * Convert a number to millions (e.g. 1,200,000 -> 1.2)
 * @param {number} num
 * @param {number} numOfDecimalPlaces
 * @returns {number} the given number in millions
 */
const convertNumToMillions = (num, numOfDecimalPlaces) => {
  return roundTo(num / 1000000, numOfDecimalPlaces);
};

/**
 * @param {number} num
 * @param {number} numOfDecimalPlaces
 * @returns {number} the given number rounded to given number of decimal
 * places
 */
const roundTo = (num, numOfDecimalPlaces) => {
  let multiplier = Math.pow(10, numOfDecimalPlaces);
  return Math.round(num * multiplier) / multiplier;
};

/**
 * @param {number} number
 * @returns {string} number with units "K", "M"
 */
const parseNumber = (number) => {
  if (number >= 1000000) return convertNumToMillions(number, 2) + "M";
  if (number >= 1000) return convertNumToThousands(number, 2) + "K";
  if (number > -1000) return number.toString();
  if (number > -1000000) return "-" + convertNumToThousands(-number, 2) + "K";
  return "-" + convertNumToMillions(-number, 2) + "M";
};

module.exports = {
  checkObject,
  capitalize,
  padStr,
  roundTo,
  parseNumber,
};
