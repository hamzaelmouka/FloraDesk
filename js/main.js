import { getPlants } from "./api.js";
import { Rocherch ,tri ,fCategorey} from "./filters.js";
import { afficheeKpis } from "./kpis.js";

const modal=document.getElementById('modale');
const name=document.getElementById('name');
const scientific=document.getElementById('scientific');
const category=document.getElementById('category');
const quantity=document.getElementById('quantity');
const price=document.getElementById('price');
const image=document.getElementById('image');
let plantes=[];
let valide="";
function afichage(list){
    const cart=document.getElementById('cart');
    cart.innerHTML="";
    list.forEach(element => {
    cart.innerHTML+=`
    <article class="bg-white rounded shadow overflow-hidden">
       <img src="${element.image}" alt="${element.name}" class="w-full h-40 object-cover">
      <div class="p-4 space-y-1">
        <div class="flex justify-between items-center">
          <h3 class="name font-bold">${element.name}</h3>
          ${element.quantity<=5 ? `<span class="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">Stock critique</span>` :" "}
        </div>

        <p class="text-sm italic text-gray-500">${element.scientificName}</p>
        <p  class="cate text-sm">${element.category} · ${element.exposition}</p>
        <p class="text-sm">Arrosage : ${element.watering}</p>

        <div class="flex justify-between font-semibold pt-2">
          <span>${element.quantity} unités</span>
          <span>${element.price} DH</span>
        </div>

        <div class="flex gap-2 pt-2">
          <button data-id="${element.id}" data-action="Modifier" class="flex-1 border rounded p-1">Modifier</button>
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
        afficheeKpis(plantes)
        tri(plantes,afichage);
        Rocherch();
        fCategorey();
    }catch(err){
        console.log(err.message);
    }
}
demarage();

document.getElementById('Ajouter').addEventListener('click', ()=>{ modal.classList.remove('hidden')});
modal.addEventListener('click',(e)=>{
    const btn=e.target.closest('button');
    if(!btn){return}
    if(btn.id==="Annuler"){
    modal.classList.add('hidden');
    valide="";
    }else{
        e.preventDefault();
        if(valide===""){
            if(name.value.trim()===""||scientific.value.trim()===""||category.value.trim()===""||quantity.value.trim()<0||price.value.trim()<0||image.value.trim()===""){
                document.getElementById('error-image').textContent="les donne de ne pas valide"
                return
            }
            const valeurs={
            name:name.value.trim(),
            scientificName:scientific.value,
            category:category.value,
            quantity:quantity.value,
            price:price.value,
            image:image.value,
            exposition:"Mi-ombre",
            watering:"Fréquent"
            }
            plantes.push(valeurs);
            console.log(1);
            afichage(plantes);
            document.querySelector('form').reset();
            modal.classList.add('hidden');
            valide="";
            afficheeKpis(plantes);

        }else{
            const plant=plantes.find((u)=>u.id===valide);
            if(name.value.trim()===""||scientific.value.trim()===""||category.value.trim()===""||quantity.value.trim()<0||price.value.trim()<0||image.value.trim()===""){
                document.getElementById('error-image').textContent="les donne de ne pas valide";
                return
            }
            plant.name=name.value.trim();
            plant.scientificName=scientific.value.trim();
            plant.category=category.value.trim();
            plant.quantity=quantity.value.trim();
            plant.price=price.value.trim();
            plant.image=image.value.trim();
            afichage(plantes);
            document.querySelector('form').reset();
            modal.classList.add('hidden');
            valide="";
        }
    }
    
});cl

document.getElementById('cart').addEventListener('click',(e)=>{
    const btn = e.target.closest('button');
    if(!btn)return;
    const action=btn.dataset.action;
    const planter=plantes.find(({id})=>id===btn.dataset.id);
    if(action==='Modifier'){
        console.log(e.target.dataset.id);
        modal.classList.remove('hidden');
        modifier(planter);
        afficheeKpis(plantes);

    }else{
        console.log(3);
        if(confirm("Supprimer cette planter ?")){
            plantes=plantes.filter((p)=>p!==planter);
            btn.closest('article').remove();
            afficheeKpis(plantes);
        }
    }
})

function modifier(p){
    name.value = p.name ;
    scientific.value=p.scientificName;
    category.value=p.category
    quantity.value=p.quantity;
    price.value=p.price;
    image.value=p.image;
    valide=p.id;
}