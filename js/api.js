import { displayErrorMessage } from "./ui.js";
//get data of plants
export async function loadPlants() {
  let data = null;
  let plants = JSON.parse(localStorage.getItem("data"));
  if (plants) {
    data = plants;
  } else {
    try {
      const response = await fetch("../plants.json");
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      data = await response.json();
      console.log(data.plants);
      plants = localStorage.setItem("data", JSON.stringify(data.plants));
      return data;
    } catch (error) {
      console.log(error.message);
    }
  }
}
// get data of meteo
export async function fetchData(city, loadingSpinner, meteoDataCard) {
  const METEO_API_URL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&countryCode=MA`;
  try {
    loadingSpinner.classList.remove("hidden");
    const response = await fetch(METEO_API_URL);
    if (!response.ok) {
      displayErrorMessage(
        meteoDataCard,
        `the type of error ${response.status}`,
      );
      throw new Error(`the type of error ${response.status}`);
    }
    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      displayErrorMessage(meteoDataCard, `Ville introuvable`);
      throw new Error(
        "Ville introuvable. Veuillez vérifier le nom de la ville.",
      );
    }
    const latitude = data.results[0].latitude;
    const longitude = data.results[0].longitude;
    const responseMeteo = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`,
    );
    if (!responseMeteo.ok) {
      loadingSpinner.classList.remove("hidden");
      throw new Error(`the type of error ${responseMeteo.status}`);
    }
    const metetData = await responseMeteo.json();
    return metetData;
  } catch (error) {
    loadingSpinner.classList.remove("hidden");
    throw new Error(error.message);
  } finally {
    loadingSpinner.classList.remove("add");
  }
}
