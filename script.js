// importing the functions touse them in the this file
import { renderPlants } from "./js/ui.js";
import { loadPlants } from "./js/api.js";
// calling the element from html
const btnOpenForm = document.querySelector("#open-form");
const planteForm = document.querySelector("#plante-form");
const closeForm = document.querySelector("#close-form");
const inventaireList = document.querySelector("#inventaire-list");
const submitFormBtn = document.querySelector("#submit-form-btn");
//getting the data from localStorage
const plants = JSON.parse(localStorage.getItem("data"));
console.log(plants);
//add event lisntener
btnOpenForm.addEventListener("click", () => {
  planteForm.classList.toggle("hidden");
});
closeForm.addEventListener("click", () => {
  planteForm.classList.toggle("hidden");
});
planteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addPlant();
});
// CRUD operation of index html
async function addPlant() {
  const name = document.querySelector("#plante-name").value;
  const category = document.querySelector("#form-categorie").value;
  const exposition = document.querySelector("#form-exposition").value;
  const quantity = document.querySelector("#forme-quantite").value;
  const price = document.querySelector("#forme-price").value;
  const image = document.querySelector("#form-imgUrl").value;
  const newPlant = { name, category, exposition, quantity, price, image };
  console.log(newPlant);
  plants.unshift(newPlant);
  localStorage.setItem("data", JSON.stringify(plants));
  renderPlants(inventaireList, plants);
  planteForm.classList.toggle("hidden");
}
//
renderPlants(inventaireList, plants);