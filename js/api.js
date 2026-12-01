//get data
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
