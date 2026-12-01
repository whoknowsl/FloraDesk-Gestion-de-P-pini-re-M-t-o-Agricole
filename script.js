// importing the functions touse them in the this file
import { renderPlants } from "./js/ui.js";
import { loadPlants } from "./js/api.js";
import { validateName, checkErrors } from "./js/validation.js";
import { calculateKpis } from "./js/kpi.js";
// calling the element from html
const btnOpenForm = document.querySelector("#open-form");
const planteForm = document.querySelector("#plante-form");
const closeForm = document.querySelector("#close-form");
const inventaireList = document.querySelector("#inventaire-list");
const submitFormBtn = document.querySelector("#submit-form-btn");
const planteName = document.querySelector("#plante-name");
const messageErrors = document.querySelectorAll(".errors");
const messageErrorName = document.querySelector("#message-error-name");
const referencesElements = document.querySelector("#references");
const UnitesEnStockElement = document.querySelector("#unites-en-stock");
const totalPrices = document.querySelector("#total-prices");
//getting the data from localStorage
const plants = JSON.parse(localStorage.getItem("data"));
loadPlants();
renderPlants(inventaireList, plants);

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
  validateName(planteName, messageErrorName);
  let hasError = false;
  messageErrors.forEach((message) => {
    if (message.textContent !== "") {
      hasError = true;
    }
  });
  if (hasError) {
    return;
  } else {
    addPlant();
    planteForm.reset();
  }
});
// CRUD operation of index html
async function addPlant() {
  const id = Date.now();
  const name = document.querySelector("#plante-name").value;
  const category = document.querySelector("#form-categorie").value;
  const scientificName = document.querySelector("#form-exposition").value;
  const quantity = document.querySelector("#forme-quantite").value;
  const price = document.querySelector("#forme-price").value;
  const image = document.querySelector("#form-imgUrl").value;
  const newPlant = {
    name,
    category,
    scientificName,
    quantity,
    price,
    image,
    id,
  };
  console.log(newPlant);
  plants.unshift(newPlant);
  localStorage.setItem("data", JSON.stringify(plants));
  renderPlants(inventaireList, plants);
  planteForm.classList.toggle("hidden");
}
//
calculateKpis(plants, referencesElements, UnitesEnStockElement, totalPrices);