//get data
export async function loadPlants() {
  try {
    const response = await fetch("../plants.json");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    console.log(data.plants);
    const plants = localStorage.setItem("data",JSON.stringify(data.plants));
  return data;
  } catch (error) {
    console.log(error.message);
    return [];
  }
}
