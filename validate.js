//js validation
function validate(){
    //request data gathering logic
   let uname = document.getElementById("username").value;
   let pass = document.getElementById("password").value;

   //form validation logic
}
if(uname == ""){
    alert("Boss please enter the username");
    return False;
}
if(pass.length<8 || pass.length>12){
    alert("password should be minimum 8 charecters");
    return False;
}
if(!regexp.test("pass"))
{
    alert("password combination of small,caps letters");
    return false;
}
return True;
