// importing the functions touse them in the this file
import { renderPlants } from "./js/ui.js";
import { loadPlants } from "./js/api.js";
// calling the element from html
const btnOpenForm = document.querySelector("#open-form");
const planteForm = document.querySelector("#plante-form");
const closeForm = document.querySelector("#close-form");
const inventaireList = document.querySelector("#inventaire-list");
//getting the data from localStorage
const plants = JSON.parse(localStorage.getItem("data")) || [];
console.log(plants.plants);
//add event lisntener
btnOpenForm.addEventListener("click", () => {
  planteForm.classList.toggle("hidden");
});
closeForm.addEventListener("click", () => {
  planteForm.classList.toggle("hidden");
});
//
renderPlants(inventaireList,plants.plants);
loadPlants();

