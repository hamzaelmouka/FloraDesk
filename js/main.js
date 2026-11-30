import { getPlants } from "./api.js";

let plantes=[];

async function demarage() {
    try{
        plantes=await getPlants();
        console.log(plantes);
    }catch(err){
        console.log(error.message);
    }
}
demarage();