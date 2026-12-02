
function roche(){
    const put=document.getElementById('search').value.trim().toLowerCase();
    const carts=document.querySelectorAll("article");
    carts.forEach((cart)=>{
        const namee=cart.querySelector(".name");
        const text=namee.textContent.toLowerCase();
        cart.classList.toggle("hidden",!text.includes(put));
    })
}
export function Rocherch(){
document.getElementById('search').addEventListener("input",()=>{
    roche();
 })
}
 function cate(){
    const put=document.getElementById('Fcatego').value.trim().toLowerCase();
    const carts=document.querySelectorAll("article");
    carts.forEach((cart)=>{
        const namee=cart.querySelector(".cate");
        const text=namee.textContent.toLowerCase();
        cart.classList.toggle("!hidden",!text.includes(put));
    })
}
export function fCategorey(){
   document.getElementById('Fcatego').addEventListener("change",()=>{
    cate();
 }) 
}

export function tri(data,afichage){
    document.getElementById('trii').addEventListener("change",()=>{
        let resultat=[...data];
        const put=document.getElementById('trii').value.trim().toLowerCase();
        if(put==="")resultat=data;
          if (put === "name-az") { resultat.sort((a, b) => a.name.localeCompare(b.name));}
          if (put === "name-za")   resultat.sort((a, b) => b.name.localeCompare(a.name));
          if (put === "price-pc")  resultat.sort((a, b) => a.price - b.price);
          if (put === "price-pd")  resultat.sort((a, b) => b.price - a.price);
          if (put === "qty-qc")    resultat.sort((a, b) => a.quantity - b.quantity);
          if (put === "qty-qd")    resultat.sort((a, b) => b.quantity - a.quantity);
          afichage(resultat);
          cate();
          roche();
    })
}