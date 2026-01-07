

//datatypes in javascript
var empid = 1001; // number
console.log(typeof empid);
var esalary = 45000.99; //number
console.log(typeof esalary);
var emobile = 7207605175;
console.log(typeof emobile);
var ename = "kusuma";
console.log(typeof ename);
var pemployee = false;
console.log(typeof pemployee);
var nbenefits;
console.log(typeof nbenefits);
var pf = null;
console.log(typeof pf); 
var empdesg = ["hr","developer","manager"];
console.log(typeof empdesg);
var custinfo = {
    cid:3001,
    cname:" buela",
    caddress: "tenali",
};
    console.log(typeof custinfo);
    //advanced datatypes(ES6)
    var tcsturnover = BigInt(987654321123456);
    console.log(typeof tcsturnover);
    var pname = Symbol("Samsung");
    console.log(typeof pname);
    var pname1 =Symbol("samsung");
    console.log(pname == pname1);