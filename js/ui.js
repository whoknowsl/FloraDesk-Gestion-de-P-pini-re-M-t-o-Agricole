// function displayig card
export function renderPlants(targetElement, plantes) {
  targetElement.innerHTML = "";
  plantes.forEach((plante) => {
    const planteCard = `<div class="plante-card rounded-xl border-1 px-1 flex flex-col gap-3" data-id="${plante.id}">
                <img class="w-full h-30 p-2 rounded-xl object-fill" src= "${plante.image == "" ? "../imgs/image.png" : plante.image}" alt="plante image">
                <div class="sm:flex sm:justify-between " id="palnte-info">
                    <div class="px-2">
                        <h4 class="font-bold text-xl">${plante.name}</h4>
                        <p class="text-xs italic">${plante.exposition}</p>
                    </div>
                     <div class="flex items-center gap-4">
                        <p class="${plante.quantity >= 5 ? "hidden" : ""} bg-[#8a6d1f] text-[#2b1d00] font-bold p-1 rounded-2xl" id="stock-alert">Stock critique</p>
                        <p class="sm:px-1 text-sm px-2 py-1 rounded-2xl self-center bg-[#1f3a2a]" id="category">${plante.category}</p>
                    </div>
                </div>
                <div class="flex justify-between px-2">
                    <p>${plante.quantity} unités</p>
                    <p>${plante.price} DH</p>
                </div>
                <div class="grid grid-cols-2 gap-4 mb-1  text-sm sm:text-md">
                    <button class="border border-[#7bd389] px-2 py-1 rounded-xl" data-action = "edit">Modifier</button>
                    <button class="border border-[#ff8a80] px-2 py-1 text-[#ff8a80] rounded-xl" data-action = "delete">Supprimer</button>
                </div>
            </div>`;
    targetElement.insertAdjacentHTML("beforeend", planteCard);
  });
}
export function messageEmptyList(targetElement, plants) {
  if (plants.length == 0) {
    targetElement.innerHTML = "";
    const message = `<div class ="flex flex-col items center justify-center gap-3"><img class ="w-full rounded-xl" src="/imgs/image-no-data-found.png"><h1 class="font-bold text-4xl text-center">No Resault</h1><p class = "text-center">Your collection list is empty</p></div>`;
    targetElement.insertAdjacentHTML("beforeend", message);
  }
}
