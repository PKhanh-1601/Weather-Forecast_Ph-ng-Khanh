// 1. Print the highest temperature to the console.
// 2. Print the lowest temperature to the console.
// 3. What is the average high temperature from the data set?
// 4. What is the average low temperature from the data set?
// 5. What is the median high temperature from the data set?
// 6. What is the median low temperature from the data set?

const highTemps = [30, 32, 31, 29, 35, 33, 34];
const lowTemps = [22, 24, 23, 21, 25, 24, 23];

const maxHigh = Math.max(...highTemps);
console.log("Highest temperature:", maxHigh);

const minLow = Math.min(...lowTemps);
console.log("Lowest temperature:", minLow);

function average(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum / arr.length;
}

const avgHigh = average(highTemps);
console.log("Average high temperature:", avgHigh);

const avgLow = average(lowTemps);
console.log("Average low temperature:", avgLow);

function median(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  } else {
    return sorted[mid];
  }
}

const medianHigh = median(highTemps);
console.log("Median high temperature:", medianHigh);

const medianLow = median(lowTemps);
console.log("Median low temperature:", medianLow);
