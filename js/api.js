export async function getPlants(params) {
    const res=await fetch("data/plants.json");
    if(!res.ok){
        throw new error("Impossible de charger les plantes");
    }
    const data=await res.json();
    return data.plants;
}
export async function getMeteo(latitude ,longitude) {
    const API=htt
    const res=await fetch(API);
    if(res.ok){
        throw new error("impossible de charger lz meteo");
    }
    const dennes=await res.json();
    return dennes;
}