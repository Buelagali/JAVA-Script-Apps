/*let numberofdays=100;
let year=365;
let month=30;
let resultYears=numberofdays/year;
console.log(Math.floor(resultYears));
numberofdays=numberofdays%year;
let resultmonths=numberofdays/month;
console.log(Math.floor(resultmonths));
console.log(numberofdays%month); */


function calculateBMI(weightKg, heightM) {
  return weightKg / (heightM * heightM);
}


const weight = 60; 
const height = 1.65; 

const bmi = calculateBMI(weight, height);
console.log(`BMI: ${bmi.toFixed(2)}`);

