import { getPlants } from "./api.js";

let plantes=[];

function afichage(list){
    const cart=document.getElementById('cart');
    cart.innerHTML="";
    list.forEach(element => {
    cart.innerHTML+=`
    <article class="bg-white rounded shadow overflow-hidden">
       <img src="${element.image}" alt="${element.name}" class="w-full h-40 object-cover">
      <div class="p-4 space-y-1">
        <div class="flex justify-between items-center">
          <h3 class="font-bold">${element.name}</h3>
          <span class="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">Stock critique</span>
        </div>

        <p class="text-sm italic text-gray-500">${element.scientificName}</p>
        <p class="text-sm">${element.category} · ${element.exposition}</p>
        <p class="text-sm">Arrosage : ${element.watering}</p>

        <div class="flex justify-between font-semibold pt-2">
          <span>${element.quantity} unités</span>
          <span>${element.price} DH</span>
        </div>

        <div class="flex gap-2 pt-2">
          <button data-id="${element.id}" class="flex-1 border rounded p-1">Modifier</button>
          <button data-id="${element.id}" class="flex-1 bg-red-600 text-white rounded p-1">Supprimer</button>
        </div>
      </div>
    </article>`
    })
}

async function demarage() {
    try{
        plantes=await getPlants();
        console.log(plantes);
        afichage(plantes);
    }catch(err){
        console.log(err.message);
    }
}
demarage();