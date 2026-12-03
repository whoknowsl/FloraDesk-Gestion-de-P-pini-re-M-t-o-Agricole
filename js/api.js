const METEO_API_URL =
  "https://geocoding-api.open-meteo.com/v1/search?name=Agadir&count=1&language=fr&countryCode=MA";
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
export async function fetchData(city) {
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&countryCode=MA`,
    );
    const data = await response.json();
    const latitude = await data.results[0].latitude;
    const longitude = await data.results[0].longitude;
    const responseMeteo = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`,
    );
    const metetData = await responseMeteo.json();
    if (!response.ok) {
      throw new Error(`the type of error ${response.status}`);
    }
    if (!responseMeteo.ok) {
      throw new Error(`the type of error ${responseMeteo.status}`);
    }
    return metetData;
  } catch (error) {
    throw new Error(error.message);
  }
}