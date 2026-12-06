import { getPlants } from "./api.js";
import { Rocherch, tri, fCategorey, selectCtg } from "./filters.js";
import { afficheeKpis } from "./kpis.js";
import { validation } from "./validation.js";
import { saveData, getData } from "./storage.js";
import { afichage } from "./cartui.js";
import { afficheM } from "./meteoui.js";
const modal = document.getElementById('modale');
const name = document.getElementById('name');
const scientific = document.getElementById('scientific');
const category = document.getElementById('category');
const quantity = document.getElementById('quantity');
const price = document.getElementById('price');
const image = document.getElementById('image');
const exposition = document.getElementById('exposition')
export let plantes = [];
let valide = "";

async function demarage() {
    try {
        plantes = getData()
        if (!plantes) {
            plantes = await getPlants();
        }
        afichage(plantes);
        afficheeKpis(plantes)
        tri(afichage);
        Rocherch();
        fCategorey();
        selectCtg();
        saveData(plantes);

    } catch (err) {
        console.error(err.message);
    }
}
demarage();

document.getElementById('Ajouter').addEventListener('click', () => { modal.classList.remove('hidden') });
modal.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) { return }
    if (btn.id === "Annuler") {
        modal.classList.add('hidden');
        valide = "";
        document.querySelector('form').reset();
    } else {
        e.preventDefault();
        if (valide === "") {
            if (validation()) {
                const valeurs = {
                    id: Date.now(),
                    name: name.value.trim(),
                    scientificName: scientific.value,
                    category: category.value,
                    quantity: Number(quantity.value),
                    price: Number(price.value),
                    image: image.value,
                    exposition: exposition.value,
                    watering: "Fréquent"
                }
                plantes.push(valeurs);
                afichage(plantes);
                document.querySelector('form').reset();
                modal.classList.add('hidden');
                valide = "";
                afficheeKpis(plantes);
                selectCtg();
            }

        } else {
            const plant = plantes.find((u) => u.id === valide);
            if (validation()) {
                plant.name = name.value.trim();
                plant.scientificName = scientific.value.trim();
                plant.category = category.value.trim();
                plant.quantity = Number(quantity.value);
                plant.price = Number(price.value);
                plant.image = image.value.trim();
                plant.exposition = exposition.value;
                afichage(plantes);
                document.querySelector('form').reset();
                modal.classList.add('hidden');
                valide = "";
                selectCtg();
                afficheeKpis(plantes);
            }
        }
    }
    saveData(plantes);
});

document.getElementById('cart').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const action = btn.dataset.action;
    const planter = plantes.find(({ id }) => String(id) === btn.dataset.id);
    if (action === 'Modifier') {
        modal.classList.remove('hidden');
        modifier(planter);
        afficheeKpis(plantes);
        selectCtg();
        validation();

    } else {
        if (confirm("Supprimer cette planter ?")) {
            plantes = plantes.filter((p) => p !== planter);
            btn.closest('article').remove();
            afficheeKpis(plantes);
            selectCtg();
            tri(afichage)
        }
    }
    saveData(plantes);
})

function modifier(p) {
    name.value = p.name;
    scientific.value = p.scientificName;
    category.value = p.category
    quantity.value = p.quantity;
    price.value = p.price;
    image.value = p.image;
    exposition.value = p.exposition;
    valide = p.id;
}



document.getElementById('form-m').addEventListener("submit", (e) => {
    e.preventDefault();
    const ville = document.getElementById("ville").value.trim();
    if (ville) afficheM(ville);
})
