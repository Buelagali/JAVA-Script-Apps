//callback funtuction with synchronous execution
console.log("hi");
let prices = [20000,30000,40000,50000];
let newprices = prices.filter((val)=>{    //callback funtion
    return val>20000;
})
console.log(newprices);
console.log("hello");


