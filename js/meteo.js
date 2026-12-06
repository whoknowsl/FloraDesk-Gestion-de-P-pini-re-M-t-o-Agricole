//
import { fetchData } from "./api.js";
import { displayMeteo } from "./ui.js";
//callin the element form document
const inputVille = document.querySelector("#input-ville");
const btnDisplayWeather = document.querySelector("#btn-display-weather");
const selectedCitys = document.querySelector("#citys");
export const meteoDataCard = document.querySelector("#meteo-data-card");
export const message = document.querySelector("#message");
export const loadingSpinner = document.querySelector("#loading-spinner");
btnDisplayWeather.addEventListener("click", async (e) => {
  const targetCity = inputVille.value;
  if (targetCity.length == 0) {
    const selectdCity = selectedCitys.value;
    const meteoCity = await fetchData(
      selectdCity,
      loadingSpinner,
      meteoDataCard,
    );
    console.log(meteoCity);
    displayMeteo(selectdCity, meteoCity, meteoDataCard);
  } else {
    const meteo = await fetchData(targetCity, loadingSpinner, meteoDataCard);
    displayMeteo(targetCity, meteo, meteoDataCard);
    console.log(meteo);
  }
});
meteoDataCard