import { plantes } from "./main.js";

const name = document.getElementById('name');
const scientific = document.getElementById('scientific');
const category = document.getElementById('category');
const quantity = document.getElementById('quantity');
const price = document.getElementById('price');
const image = document.getElementById('image');
const exposition = document.getElementById('exposition');
const errore=document.querySelector('.errore')
const errorn=document.querySelector('.errorn')
const errornn=document.querySelector('.errornn')
const errorc=document.querySelector('.errorc')
const errorq=document.querySelector('.errorq');
const errorp=document.querySelector('.errorp');
const errori=document.querySelector('.errori');
const regexNom = /^[A-Za-zÀ-ÿ '\-]{3,30}$/;
const regexPrix = /^\d+(\.\d{1,2})?$/;
const quantityRegex = /^\d+$/;
const imageregex=/^https:\/\//
import { valide } from "./main.js";

export function validation() {
    if (nomvalide(errorn,name)&&nomvalide(errornn,scientific)&&cgyeptn(errorc,category)&&cgyeptn(errore,exposition)&&pricevalide()&&qnttvalide()&&imagee()){
        return true ;
    }else return false ;
}

function pricevalide() {
    if (regexPrix.test(price.value.trim())) {
        errorp.textContent = "";
        return true;
    } else {
        errorp.textContent = " Entrez un nombre positif..";
        return false;
    }
}
function qnttvalide() {
    if (quantityRegex.test(quantity.value.trim())) {
        errorq.textContent = "";
        return true;
    } else {
        errorq.textContent = " Entrez un nombre positif.";
        return false;
    }
}
function cgyeptn(x,a){
    if(a.value.trim()!==""){
     x.textContent = "";
        return true;
    } else {
        x.textContent = " Choisissez une option.";
        return false;
    }
}
function nomvalide(x, a) {
    let nom=false;
    if(valide===""){
     nom=plantes.some((p)=>p.name.toLowerCase().trim()===a.value.toLowerCase().trim());
    }
    if (regexNom.test(a.value.trim())&&!nom) {
        x.textContent = "";
        return true;
    } else {
        if(nom){
            x.textContent = " Ce nom existe déjà. Entrez un autre nom .";
        return false;
        }
        x.textContent = " Entrez un nom entre 3 et 30 caractères.";
        return false;
    }
}
function imagee(){
    if (imageregex.test(image.value.trim())||image.value.trim()==="") {
        errori.textContent = "";
        return true;
    } else {
        errori.textContent = "Le lien de l'image n'est pas valide.";
        return false;
    }
}