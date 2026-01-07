//arrays in js
let pnames = ["realme", "lg", "samsung", "vivo"]; //literal syntax
let prices = new Array(20000, 25000, 30000, 15000); //object syntax
//to get values
console.log(pnames[2]);
for (let names of pnames) {
  console.log(names);
}
//for each method
let productNeeds = pnames.forEach((val) => {
  console.log(val);
});
//to add
//push,unshift,splice
pnames.push("poco");
console.log(pnames);
pnames.unshift("oppo");
console.log(pnames);
pnames.splice(2, 0, "oneplus", "nothing");
console.log(pnames);
//to remove
//pop,shift,splice
pnames.pop();
console.log(pnames);
pnames.shift();
console.log(pnames);
pnames.splice(2, 1);
console.log(pnames);
//to get portion of array
//slice
console.log(pnames.slice(2, 4));
console.log(pnames.slice(-4, -2));
//to sort
prices.sort();
console.log(prices);
prices.reverse();
console.log(prices);
//t update
pnames[2] = "asus";
console.log(pnames);
//to concate
let pnames2 = ["infinix", "htc"];
console.log(pnames.concat(pnames2));
//spread operator
let brands = [...pnames, ...pnames2];
console.log(brands);
//array advanced methods(es6 arrays)
//reduce method
let sum = prices.reduce((total, val) => {
  return total + val;
}); //reduce callback method
console.log(sum);
//map method
let offeredPrices = prices.map((val) => {
  return val - 4000;
});
console.log(offeredPrices);
//i need to explore more methods like filter,find,findindex,some,every
