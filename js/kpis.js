export function afficheeKpis(list){
    const references=list.filter((p)=>p.quantity>0).length;
    const quantite = list.reduce((total, p) => total + p.quantity, 0);
    const valeur = list.reduce((total, p) => total + p.quantity * p.price, 0);
    document.getElementById("kpi-refs").textContent = references;
    document.getElementById("kpi-qty").textContent = quantite;
    document.getElementById("kpi-value").textContent = valeur + " DH";
}