const arrays=[1,2,3,4,5];
()=>{}
()=>({})
const result = arrays.map((n)=>({
    var:n,
    sqr:n*n
}));
console.log(result);
