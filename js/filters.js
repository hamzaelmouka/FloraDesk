import { afichage } from "./cartui.js";
import { plantes } from "./main.js";
let copie=[];
function roche() {
    const put = document.getElementById('search').value.trim().toLowerCase();
    afichage([...copie].filter(plante=>plante.name.toLowerCase().includes(put)));
}
export function Rocherch() {
    document.getElementById('search').addEventListener("input", () => {
        roche();
    })
}
function cate() {
    let nombre=0;
    const put = document.getElementById('Fcatego').value.trim().toLowerCase();
    if(put){
    copie=[...plantes].filter(plante=>plante.category.toLowerCase()===put);
    nombre=copie.length;
    }else{
        copie=[...plantes];
     nombre=copie.length;
    }
    // document.getElementById('nombrCate').textContent+=nombre;
}
export function fCategorey() {
    document.getElementById('Fcatego').addEventListener("change", () => {
        tri();
        
    })
}


export function tri() {
    cate();
        const put = document.getElementById('trii').value.trim().toLowerCase();
        if (put === "name-az") { copie.sort((a, b) => a.name.localeCompare(b.name)); }
        if (put === "name-za") copie.sort((a, b) => b.name.localeCompare(a.name));
        if (put === "price-pc") copie.sort((a, b) => a.price - b.price);
        if (put === "price-pd") copie.sort((a, b) => b.price - a.price);
        if (put === "qty-qc") copie.sort((a, b) => a.quantity - b.quantity);
        if (put === "qty-qd") copie.sort((a, b) => b.quantity - a.quantity);
        roche();
}

export function selectCtg() {
    const select = document.getElementById('Fcatego');
    const choix = select.value;
    select.innerHTML = "";
    select.innerHTML = `<option value="">Toutes les catégories</option>`
    const dega = [];
    plantes.forEach(element => {
        if (!dega.includes(element.category.trim())){
            select.innerHTML += `<option value="${element.category.trim()}">${element.category.trim()}</option>`
            dega.push(element.category.trim());
        }
    });
    select.value = dega.includes(choix) ? choix : "";
    tri();

}