"use strict";

function createFilter(callback) {
  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  return function (array) {
    if (!Array.isArray(array)) {
      throw new TypeError("argument must be an array");
    }
    if (array.length === 0) {
      return [];
    }

    return array.filter(callback);
  };
}
const arrNumb = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const getEvenNumbers = createFilter((el) => el % 2 === 0);
console.log(getEvenNumbers(arrNumb));

const getGreateTenNumbers = createFilter((el) => el > 10);
console.log(getGreateTenNumbers(arrNumb));
