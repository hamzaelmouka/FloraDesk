export async function getPlants() {
    const res=await fetch("data/plants.json");
    if(!res.ok){
        throw new Error("Impossible de charger les plantes");
    }
    const data=await res.json();
    return data.plants;
}
export async function getMeteo(latitude ,longitude) {
    const API=`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`;
    const res=await fetch(API);
    if(!res.ok){
        throw new Error("impossible de charger la meteo");
    }
    const donnes=await res.json();
    // console.log(donnes.current);
    return donnes.current;
}

export async function getCoordonnees(ville) {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr`
  );
  if (!res.ok) throw new Error("Erreur réseau");

  const data = await res.json();
  if (!data.results) throw new Error("Ville introuvable");

  return {
    latitude: data.results[0].latitude,
    longitude: data.results[0].longitude,
    nom: data.results[0].name
  };
}