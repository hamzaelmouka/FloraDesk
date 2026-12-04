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
        errorp.textContent = " entre un nembre positive .";
        return false;
    }
}
function qnttvalide() {
    if (quantityRegex.test(quantity.value.trim())) {
        errorq.textContent = "";
        return true;
    } else {
        errorq.textContent = " entre un nembre positive .";
        return false;
    }
}
function cgyeptn(x,a){
    if(a.value.trim()!==""){
     x.textContent = "";
        return true;
    } else {
        x.textContent = " choiaser une option";
        return false;
    }
}
function nomvalide(x, a) {
    if (regexNom.test(a.value.trim())) {
        x.textContent = "";
        return true;
    } else {
        x.textContent = " entre un nom entre 3 et 30 caracter .";
        return false;
    }
}
function imagee(){
    if (imageregex.test(image.value.trim())||image.value.trim()==="") {
        errori.textContent = "";
        return true;
    } else {
        errori.textContent = "le lien de image ne pas valide .";
        return false;
    }
}