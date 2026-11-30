export async function getPlants(params) {
    const res=await fetch("data/plants.json");
    if(!res.ok){
        throw new error("Impossible de charger les plantes");
    }
    const data=await res.json();
    return data.plants;
}