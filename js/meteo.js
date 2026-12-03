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
  const targetCity = inputVille.value;
  if (targetCity.length == 0) {
    const selectdCity = selectedCitys.value;
    const meteoCity = await fetchData(selectdCity);
    console.log(meteoCity);
    displayMeteo(selectdCity, meteoCity, meteoDataCard);
  }
  const meteo = await fetchData(targetCity);
  displayMeteo(targetCity, meteo, meteoDataCard);
  console.log(meteo);
});
