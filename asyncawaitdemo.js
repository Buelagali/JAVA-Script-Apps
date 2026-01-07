//async await
const movierating = () => {
    return new Promise((reslove,reject) => {
        let rating = 4.5;
        if(rating > 4){
            reslove("good");
        }
        else{
            reject("wate of ur time");
        }
    })

}
// to call promise with async await
const movieresult = async() => {
    try{

    const result = await movierating();
     console.log(result);
    }
    catch(error){
        console.log(error);

    }

} 

movieresult();
