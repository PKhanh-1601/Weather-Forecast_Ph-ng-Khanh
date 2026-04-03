// In your JavaScript file, copy and paste the following array:
// var highTemperatures = [55, 57, 53, 47, 56, 50];
// var lowTemperatures = [33, 30, 29, 35, 31, 32]; 
// Print the first high temperature to the console.
// Print the last low temperature to the console.
// What is the average high temperature from the data set?
// What is the average low temperature from the data set?

var highTemperatures = [55, 57, 53, 47, 56, 50];
var lowTemperatures = [33, 30, 29, 35, 31, 32];
console.log(highTemperatures[0]);
console.log(lowTemperatures[lowTemperatures.length - 1]);   
var totalHigh = 0;
for (var i = 0; i < highTemperatures.length; i++) {
  totalHigh += highTemperatures[i];
}
var averageHigh = totalHigh / highTemperatures.length;
console.log(averageHigh);
var totalLow = 0;   
for (var i = 0; i < lowTemperatures.length; i++) {
  totalLow += lowTemperatures[i];
}
var averageLow = totalLow / lowTemperatures.length;
console.log(averageLow);