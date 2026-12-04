
import { plantes } from "./main.js";
function roche() {
    const put = document.getElementById('search').value.trim().toLowerCase();
    const carts = document.querySelectorAll("article");
    carts.forEach((cart) => {
        const namee = cart.querySelector(".name");
        const text = namee.textContent.toLowerCase();
        cart.classList.toggle("hidden", !text.includes(put));
    })
}
export function Rocherch() {
    document.getElementById('search').addEventListener("input", () => {
        roche();
    })
}
function cate() {
    const put = document.getElementById('Fcatego').value.trim().toLowerCase();
    const carts = document.querySelectorAll("article");
    carts.forEach((cart) => {
        const namee = cart.querySelector(".cate");
        const text = namee.textContent.toLowerCase();
        cart.classList.toggle("!hidden", !text.includes(put));
    })
}
export function fCategorey() {
    document.getElementById('Fcatego').addEventListener("change", () => {
        cate();
    })
}

export function tri(afichage) {
    document.getElementById('trii').addEventListener("change", () => {
        let resultat = [...plantes];
        const put = document.getElementById('trii').value.trim().toLowerCase();
        if (put === "") resultat = plantes;
        if (put === "name-az") { resultat.sort((a, b) => a.name.localeCompare(b.name)); }
        if (put === "name-za") resultat.sort((a, b) => b.name.localeCompare(a.name));
        if (put === "price-pc") resultat.sort((a, b) => a.price - b.price);
        if (put === "price-pd") resultat.sort((a, b) => b.price - a.price);
        if (put === "qty-qc") resultat.sort((a, b) => a.quantity - b.quantity);
        if (put === "qty-qd") resultat.sort((a, b) => b.quantity - a.quantity);
        afichage(resultat);
        cate();
        roche();
    })
}

export function selectCtg() {
    const select = document.getElementById('Fcatego');
    const choix = select.value;
    select.innerHTML = "";
    select.innerHTML = `<option value="">Toutes les catégories</option>`
    const dega = [];
    const list = document.querySelectorAll('.catee');
    list.forEach(element => {
        if (!dega.includes(element.textContent.trim())) {
            select.innerHTML += `<option value="${element.textContent.trim()}">${element.textContent.trim()}</option>`
            dega.push(element.textContent.trim());
        }
    });
    select.value = dega.includes(choix) ? choix : "";
    cate();
    roche();
}