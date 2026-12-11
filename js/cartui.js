export function afichage(list) {
    const cart = document.getElementById('cart');
    cart.innerHTML = "";
    list.forEach(element => {
        cart.innerHTML += `
    <article class="group bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden flex flex-col hover:shadow-lg hover:-translate-y-1 transition duration-300">
  <div class="relative">
    <img src="${element.image}" alt="${element.name}" class="w-full h-44 object-cover group-hover:scale-105 transition duration-500">
    ${element.quantity <= 5 ? `<span class="absolute top-3 right-3 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">⚠️ Stock critique</span>` : ""}
  </div>

  <div class="p-4 flex flex-col flex-1 space-y-2">
    <div>
      <h3 class="name text-lg font-bold text-emerald-900">${element.name}</h3>
      <p class="text-sm italic text-slate-500">${element.scientificName}</p>
    </div>

    <p class="cate text-sm text-slate-600">
      <span class="catee inline-block bg-emerald-100 text-emerald-800 text-xs font-medium px-2 py-0.5 rounded-full">${element.category}</span>
      · ${element.exposition}
    </p>

    <p class="text-sm text-slate-600">💧 Arrosage : ${element.watering}</p>

    <div class="flex justify-between items-center pt-3 mt-auto border-t border-slate-100">
      <span class="text-sm font-medium text-slate-600">📦 ${element.quantity} unités</span>
      <span class="text-lg font-extrabold text-emerald-800">${element.price} DH</span>
    </div>

    <div class="flex gap-2 pt-2">
      <button data-id="${element.id}" data-action="Modifier" class="flex-1 border border-emerald-600 text-emerald-700 hover:bg-emerald-50 transition rounded-xl py-1.5 font-medium">Modifier</button>
      <button data-id="${element.id}" class="flex-1 bg-red-600 hover:bg-red-700 transition text-white rounded-xl py-1.5 font-medium">Supprimer</button>
    </div>
  </div>
</article>`
    })
}

