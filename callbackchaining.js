//callback chaining
const studentdetails = () =>{
console.log("studentinfo");
setTimeout(()=>{
    let rollnumbers = [1,2,3,4];
console.log(rollnumbers);
setTimeout((rollnum) => {
    let data = {
        sname:"Buela",
        qualification:"btech"
    }
    console.log(`student name is  ${data.sname} qualification is ${data.qualification}
        rollnumber is ${rollnum}`)
}, 2000,rollnumbers[1]);
},2000)
}
studentdetails();
//if we implemented logic with multiple callbacks thre will be a callbackhell problem
