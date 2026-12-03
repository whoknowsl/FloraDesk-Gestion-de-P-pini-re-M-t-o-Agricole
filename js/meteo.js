//
import { fetchData } from "./api.js";
import { displayMeteo } from "./ui.js";
//callin the element form document
const inputVille = document.querySelector("#input-ville");
const btnDisplayWeather = document.querySelector("#btn-display-weather");
const selectedCitys = document.querySelector("#citys");
const meteoDataCard = document.querySelector("#meteo-data-card");
btnDisplayWeather.addEventListener("click", async (e) => {
  e.stopPropagation();
  let meteo = null;
  const targetCity = inputVille.value;
  if (targetCity.length == 0) {
    const selectdCity = selectedCitys.value;
    meteo = await fetchData(selectdCity);
    displayMeteo(selectdCity, meteo, meteoDataCard);
  }
  meteo = await fetchData(targetCity);
  displayMeteo(targetCity, meteo, meteoDataCard);
  console.log(meteo);
});
