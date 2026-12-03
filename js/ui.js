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
// display meteo information
export function displayMeteo(city, data, targetElement) {
  const currentWeather = {
    temperature: data.current.temperature_2m,
    vent: data.current.wind_speed_10m,
    precipitation: data.current.precipitation,
  };
  const unitsUtilisable = {
    temperature: data.current_units.temperature_2m,
    vent: data.current_units.wind_speed_10m,
    precipitation: data.current_units.precipitation,
  };
  targetElement.innerHTML = "";
  const cardMeteo = `<div
          class="bg-[#16251c] px-4 py-3 rounded-2xl flex flex-col gap-3 border-1 border-[#243a2c]"
          id="meteo-info-data"
        >
          <p id="city-text" class="text-[#b9e8c1]">${city}, maintenant</p>
          <p id="temperature-text" class="text-[70px] font-bold">${currentWeather.temperature} ${unitsUtilisable.temperature}</p>
          <p
            class="bg-[#2f4b39] text-[#b9e8c1] self-start px-2 py-1 rounded-xl"
           id="">
            Ciel dégagé
          </p>
        </div>
        <div
          class="bg-[#16251c] px-4 py-4 rounded-2xl border-1 border-[#243a2c] flex flex-col justify-between"
        >
          <div>
            <p class="text-[#b9e8c1]">Vent</p>
            <p id="vent-text" class="font-bold text-[30px]">${currentWeather.vent} ${unitsUtilisable.vent}</p>
          </div>
          <div>
            <p class="text-[#b9e8c1]">Précipitations</p>
            <p  id="precipitation-text" class="font-bold text-[30px]">${currentWeather.precipitation} ${unitsUtilisable.precipitation}</p>
          </div>
        </div>`;

  targetElement.insertAdjacentHTML("beforeend", cardMeteo);
}