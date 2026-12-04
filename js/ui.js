function displayTempMessage(value) {
  let warningMessage = null;
  let iconWeather = null;
  if (value <= 26 && value > 20) {
    warningMessage =
      " Il fait un grand soleil aujourd'hui ! N'oublie pas de prendre tes lunettes de soleil.";
    iconWeather = `<i class="fa-solid fa-sun"></i>`;
  } else if (value <= 20 && value > 10) {
    warningMessage =
      "Le temps est agréable et calme aujourd'hui. C'est une journée idéale pour sortir !";
    iconWeather = `<i class="fa-solid fa-cloud-sun"></i>`;
  } else {
    warningMessage =
      "Il fait plutôt froid dehors aujourd'hui ! N'oublie pas de bien te couvrir et de mettre un manteau chaud avant de sortir.";
    iconWeather = `<i class="fa-solid fa-igloo"></i>`;
  }
  return { warningMessage, iconWeather };
}
function displayWindMessage(value) {
  let warningMessage = null;
  let iconWeather = null;
  if (value >= 30) {
    warningMessage =
      "Il y a beaucoup de vent aujourd'hui ! Fais attention en sortant.";
    iconWeather = `<i class="fa-solid fa-wind"></i> `;
  } else {
    warningMessage =
      "Le temps est agréable et calme aujourd'hui. C'est une journée idéale pour sortir !";
  }
  return { warningMessage, iconWeather };
}
function displayRainMessage(value) {
  let warningMessage = null;
  let iconWeather = null;
  if (value > 0) {
    warningMessage =
      "Il pleut aujourd'hui ! N'oublie pas de prendre ton parapluie avant de sortir.";
    iconWeather = `<i class="fa-solid fa-cloud-rain"></i>`;
  }
  return { warningMessage, iconWeather };
}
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
//message empty list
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
  const temperatureMessage = displayTempMessage(
    currentWeather.temperature,
  ).warningMessage;
  const temperatureIcone = displayTempMessage(
    currentWeather.temperature,
  ).iconWeather;
  const windMessage = displayWindMessage(currentWeather.vent).warningMessage;
  const windIcone = displayWindMessage(currentWeather.vent).iconWeather;
  const rainMessage = displayRainMessage(
    currentWeather.precipitation,
  ).warningMessage;
  const rainIcone = displayRainMessage(
    currentWeather.precipitation,
  ).iconWeather;
  targetElement.innerHTML = "";
  const cardMeteo = `<div
          class="bg-[#16251c] px-4 py-3 rounded-2xl flex flex-col gap-3 border-1 border-[#243a2c]"
          id="meteo-info-data"
        >
          <p id="city-text" class="text-[#b9e8c1]">${city}, maintenant</p>
          <p id="temperature-text" class="text-[70px] font-bold">${currentWeather.temperature} ${unitsUtilisable.temperature}     ${temperatureIcone == null ? "" : temperatureIcone}</p>
          <p
            class="bg-[#2f4b39] text-[#b9e8c1] self-start px-2 py-1 rounded-xl"
             id="warning-message">
            ${temperatureMessage == null ? "" : temperatureMessage} 
          </p>
          
        </div>
        <div
          class="bg-[#16251c] px-4 py-4 rounded-2xl border-1 border-[#243a2c] flex flex-col justify-between"
        >
          <div>
            <p class="text-[#b9e8c1]">Vent</p>
            <p id="vent-text" class="font-bold text-[30px]">${currentWeather.vent} ${unitsUtilisable.vent}    ${windIcone == null ? "" : windIcone}</p>
            <p
            class="bg-[#2f4b39] text-[#b9e8c1] self-start px-2 py-1 rounded-xl"
             id="warning-message">
            ${windMessage == null ? "" : windMessage} 
          </p>
          </div>
          <div>
            <p class="text-[#b9e8c1]">Précipitations</p>
            <p  id="precipitation-text" class="font-bold text-[30px]">${currentWeather.precipitation} ${unitsUtilisable.precipitation}      ${rainIcone == null ? "" : rainIcone}</p>
            <p
            class="bg-[#2f4b39] text-[#b9e8c1] self-start px-2 py-1 rounded-xl"
             id="warning-message">
            ${rainMessage == null ? "" : rainMessage} 
          </p>
          </div>
        </div>`;

  targetElement.insertAdjacentHTML("beforeend", cardMeteo);
}
//display error message
export function displayErrorMessage(targetElement, messageContent) {
  targetElement.innerHTML = "";
  const message = `<p class= text-4xl>${messageContent}</p>`;
  targetElement.insertAdjacentHTML("beforeend", message);
}
