//API calling using async await
const getDetails = async () => {
  //request data gathring logic
  let userid = document.getElementById("user ID").value;
  let para = document.getElementById("simple");
  let result = document.getElementById("sample");
  //vallidation logic
  if (useerID == " ") {
    alert("please enter userID");
    return;
  }
  para.style.display = "block";
  //business logic
  try{
    const [userres,postres] = await Promise.all([
        fetch(`https://jsonplaceholder.typicode.com/users/${userID}`),
        fetch(`https://jsonplaceholder.typicode.com/posts/userid = ${userID}`),
]);
const userdata = await userres.json();
const postdata = await postres.json();
result.innerHTML = `
<h3>${userdata.name}</h3>
<p>${userdata.email}</p>
<h3>posts</h3>
<ul>
${postdata.map((item) => '
    <li>${item.title')}`
;
  }
  catch(error){
    result.innerHTML = " <h3>Something went wrong</h3>";
    
  }
};
