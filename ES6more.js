//multi line string
//backtick(`)
let info = `welcome to it
 welcome tovignan
 welcome to mernstack`;
console.log(info);
//string interpolation
let firstName = "kusuma";
let lastName = "krapa";
console.log(`${firstName} ${lastName}`);
//array destructuring
let pnames = ["realme","l6","vivo"];
let[brand1,brand2,brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const movieinfo = {
    movie: "Bahubali",
    hero: "prabhas",
    director:"rajmoli"
}
let{movie,hero,director} = movieinfo;
console.log(movie);
console.log(hero);
console.log(director);
