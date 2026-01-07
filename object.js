
//objects in js
const Movieinfo = {
    movieName: "Karunamayudu",
    heroname: "Jesus",
    directorname: "Christ",
}
 //how to get properties
console.log(Movieinfo.heroname);
console.log(Movieinfo["directorname"]);
//for in
for(let info in Movieinfo){
    console.log(Movieinfo[info]);
}
//advance object methods es6+
////object.keys
Object.keys(Movieinfo).forEach((key)=>{
    console.log(key);
})
//to get only values
//object.values
Object.values(Movieinfo).forEach((val)=>{
    console.log(val);
})
//to get both keys and values
//object.entries
Object.entries(Movieinfo).forEach((entry)=>{
    console.log(entry[0] + "  " + entry[1]);
});
//for of
for (let [info, infoval] of Object.entries(Movieinfo)) {
    console.log(info + "  " + infoval);
}
//i need to explore more methods on object
//nested objects
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart objects
const Order={
    products:[
        {pid: 1001,pname: "drone", pprice: 50000},
        {pid: 1002,pname: "camera", pprice: 30000},
     ],
     shippingaddress:{
        area: "varahapuram",
        pincode: 522261,
    },
    userinfo: {
        uid: 2000,
        uname: "buela",
    }
}
console.log(Order.userinfo.uname);