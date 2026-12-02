// importing the functions touse them in the this file
import { renderPlants } from "./js/ui.js";
import { loadPlants } from "./js/api.js";
import {
  validateName,
  validateQuantite,
  validatePrice,
} from "./js/validation.js";
import { calculateKpis } from "./js/kpi.js";
// calling the element from html
const btnOpenForm = document.querySelector("#open-form");
const planteForm = document.querySelector("#plante-form");
const closeForm = document.querySelector("#close-form");
const inventaireList = document.querySelector("#inventaire-list");
const annulerFormBtn = document.querySelector("#annuler-form-btn");
const planteName = document.querySelector("#plante-name");
const formeQuantite = document.querySelector("#forme-quantite");
const formePrice = document.querySelector("#forme-price");
const formImgUrl = document.querySelector("#form-imgUrl");
const messageErrors = document.querySelectorAll(".errors");
const messageErrorName = document.querySelector("#message-error-name");
const messageErrorQuantite = document.querySelector("#message-error-quantite");
const messageErrorPrice = document.querySelector("#message-error-price");
const messageErrorImgUrl = document.querySelector("#message-error-imgUrl");
const referencesElements = document.querySelector("#references");
const UnitesEnStockElement = document.querySelector("#unites-en-stock");
const totalPrices = document.querySelector("#total-prices");
//getting the data from localStorage
const plants = JSON.parse(localStorage.getItem("data"));
loadPlants();
renderPlants(inventaireList, plants);
calculateKpis(plants, referencesElements, UnitesEnStockElement, totalPrices);
console.log(plants);
//add event lisntener
btnOpenForm.addEventListener("click", () => {
  planteForm.classList.toggle("hidden");
});
closeForm.addEventListener("click", () => {
  planteForm.classList.toggle("hidden");
});
annulerFormBtn.addEventListener("click", () => {
  planteForm.classList.toggle("hidden");
});
planteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  validateName(planteName, messageErrorName);
  validateQuantite(formeQuantite, messageErrorQuantite);
  validatePrice(formePrice, messageErrorPrice);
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
  const exposition = document.querySelector("#form-exposition").value;
  const quantity = document.querySelector("#forme-quantite").value;
  const price = document.querySelector("#forme-price").value;
  const image = document.querySelector("#form-imgUrl").value;
  const newPlant = {
    name,
    category,
    exposition,
    quantity,
    price,
    image,
    id,
  };
  plants.unshift(newPlant);
  localStorage.setItem("data", JSON.stringify(plants));
  renderPlants(inventaireList, plants);
  calculateKpis(plants, referencesElements, UnitesEnStockElement, totalPrices);
  planteForm.classList.toggle("hidden");
}
//
