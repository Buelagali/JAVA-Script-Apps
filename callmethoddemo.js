//call method
const movieInfo = {
    moviedetails : function(rating,review)  {
       return this.heroname +" " + this.villanname +" "+ rating+ " "+review; 
    }
}
const bhahubali = {
    heroname :"prabas",
    villanname : "rana"
}
//console.log(movieInfo.moviedetails.call(bhahubali,4.5,"goodmovie"));
//by using apply method
console.log(movieInfo.moviedetails.apply(bhahubali))