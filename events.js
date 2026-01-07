//event logic
function buttonresult() {
    alert("hi");
}
let buttonvalue = document.getElementById("demo");
buttonvalue.addEventListener("click",buttonresult);
const buttonresult1=()=> {
    alert("hello");
}
let buttonvalue1=document.getElementById("demo1");
buttonvalue1.addEventListener("click",buttonresult1);
//dynamic logic
let info_value=document.getElementById("info");
const mouseoverres = ()=>{
    info_value.style.color="blue";
}
const mouseoutres = ()=>{
    info_value.style.color="";

};
info_value.addEventListener("mouseover",mouseoverres);
info_value.addEventListener("mouseout",mouseoutres);
//on input llogic
let inputval = document.getElementById("fName");
let paraval = document.getElementById("sample");
const oninputResult = () => {
  let inputinfo = inputval.value;
  paraval.textContent = inputinfo;
};
inputval.addEventListener("input", oninputResult);