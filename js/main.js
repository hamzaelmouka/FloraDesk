import { getPlants } from "./api.js";
import { Rocherch, tri, fCategorey, selectCtg } from "./filters.js";
import { afficheeKpis } from "./kpis.js";
import { validation } from "./validation.js";
import { saveData, getData } from "./storage.js";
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
export let valide = "";

async function demarage() {
    try {
        plantes = getData()
        if (!plantes) {
            plantes = await getPlants();
        }
        afficheeKpis(plantes)
        tri();
        Rocherch();
        fCategorey();
        selectCtg();
        saveData(plantes);

    } catch (err) {
        console.error(err.message);
    }
}
demarage();

document.getElementById('Ajouter').addEventListener('click', () => {
    modal.classList.remove('hidden')
    document.getElementById('title').textContent = "Ajouter une plante";
});
modal.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) { return }
    if (btn.id === "Annuler") {
        modal.classList.add('hidden');
        valide = "";
        document.querySelector('.formm').reset();
        document.querySelector('.errore').textContent = "";
        document.querySelector('.errorn').textContent = "";
        document.querySelector('.errornn').textContent = "";
        document.querySelector('.errorc').textContent = "";
        document.querySelector('.errorq').textContent = "";
        document.querySelector('.errorp').textContent = "";
        document.querySelector('.errori').textContent = "";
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
                tri();
                document.querySelector('.formm').reset();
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
                tri();
                document.querySelector('.formm').reset();
                modal.classList.add('hidden');
                valide = "";
                afficheeKpis(plantes);
                selectCtg();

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
        document.getElementById('title').textContent = "Modifier la plante";
        modifier(planter);

    } else {
        if (confirm("Supprimer cette plante ?")) {
            plantes = plantes.filter((p) => p !== planter);
            tri();
            afficheeKpis(plantes);
            selectCtg();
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

document.getElementById('trii').addEventListener("change", () => {
    tri();
});


document.getElementById('form-m').addEventListener("submit", (e) => {
    e.preventDefault();
    const ville = document.getElementById("ville").value.trim();
    if (ville) afficheM(ville);
})

function categotyy(p){
    let object={};
    p.forEach(element => {
        if(object[element.category]){
            object[element.category]++;
        }else{
            object[element.category]=1;
        }
    });
    console.log(object);
    return object;
}
categotyy(plantes);