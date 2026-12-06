import { getCoordonnees, getMeteo } from "./api.js";
import { saveville , getville} from "./storage.js";

export async function afficheM(ville) {
    const Chargement = document.getElementById('meteo-ch');
    const meteoo = document.getElementById('meteo-res');
    const err = document.getElementById('meteo-err');
    Chargement.classList.remove('hidden');
    meteoo.classList.add('hidden');
    err.classList.add('hidden');
    try {
        const coordone = await getCoordonnees(ville);
        const data = await getMeteo(coordone.latitude, coordone.longitude);
        document.getElementById("meteo-n").textContent = coordone.nom;
        document.getElementById("meteo-t").textContent = data.temperature_2m + " °C";
        document.getElementById("meteo-v").textContent = data.wind_speed_10m + " Km/h";
        document.getElementById("meteo-p").textContent = data.precipitation + " mm";
        const result = document.getElementById('result');
        if (data.precipitation > 0) {
            result.textContent = "Risque de pluie : réduire l'arrosage extérieur.";
        } else if (data.temperature_2m >= 30) {
            result.textContent = "Forte chaleur : surveiller l'hydratation des plantes.";
        } else if (data.temperature_2m <= 5) {
            result.textContent ="Risque de froid : protéger les plantes sensibles.";
        } else if (data.wind_speed_10m >= 30) {
            result.textContent = "Vent fort : mettre les plantes fragiles à l'abri.";
        } else {
            result.textContent = "Conditions favorables : arrosage normal."
        }
        meteoo.classList.remove('hidden');
        saveville(coordone.nom);

    } catch (error) {

        err.textContent = error.message;
        err.classList.remove("hidden");
        console.error(error);
    } finally {
        Chargement.classList.add("hidden");
    }
}

const derniereV = getville();
if (derniereV) {
    document.getElementById("ville").value = derniereV;
    afficheM(derniereV);  
}