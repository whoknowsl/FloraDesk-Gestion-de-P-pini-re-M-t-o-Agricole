// importing the functions touse them in the this file
import { renderPlants, messageEmptyList } from "./js/ui.js";
import { loadPlants } from "./js/api.js";
// import { filterdArray } from "./js/calculation.js";
import {
  validateName,
  validateQuantite,
  validatePrice,
} from "./js/validation.js";
import { calculateKpis } from "./js/kpi.js";
// calling the element from html
const btnOpenForm = document.querySelector("#open-form");
const planteForm = document.querySelector("#plante-form");
const deleteModal = document.querySelector("#delete-modal");
const closeForm = document.querySelector("#close-form");
const inventaireList = document.querySelector("#inventaire-list");
const annulerFormBtn = document.querySelector("#annuler-form-btn");
const confirmDelete = document.querySelector("#confirm-delete");
const cancelDelete = document.querySelector("#cancel-delete");
const planteName = document.querySelector("#plante-name");
const formExposition = document.querySelector("#form-exposition");
const formCategorie = document.querySelector("#form-categorie");
const formeQuantite = document.querySelector("#forme-quantite");
const submitFormBtn = document.querySelector("#submit-form-btn");
const formePrice = document.querySelector("#forme-price");
const formImgUrl = document.querySelector("#form-imgUrl");
const messageErrors = document.querySelectorAll(".errors");
const messageErrorName = document.querySelector("#message-error-name");
const messageErrorQuantite = document.querySelector("#message-error-quantite");
const messageErrorPrice = document.querySelector("#message-error-price");
const referencesElements = document.querySelector("#references");
const UnitesEnStockElement = document.querySelector("#unites-en-stock");
const totalPrices = document.querySelector("#total-prices");
const inputRechercher = document.querySelector("#input-rechercher");
const selecteCategorie = document.querySelector("#categorie");
const selectedSort = document.querySelector("#sort");
// editingId
let editingId = null;
let deletingId = null;
//getting the data from localStorage
const plants = await loadPlants();
loadPlants();
renderPlants(inventaireList, plants);
messageEmptyList(inventaireList, plants);
// messageEmptyList()
calculateKpis(plants, referencesElements, UnitesEnStockElement, totalPrices);
//add event lisntener
btnOpenForm.addEventListener("click", () => {
  planteForm.classList.remove("hidden");
});
closeForm.addEventListener("click", () => {
  planteForm.classList.toggle("hidden");
  planteForm.reset();
});
annulerFormBtn.addEventListener("click", () => {
  planteForm.classList.toggle("hidden");
  planteForm.reset();
});
inventaireList.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const card = btn.closest(".plante-card");
  if (btn.dataset.action === "edit") {
    editingId = card.dataset.id;
    openEditeForm(editingId);
  } else if (btn.dataset.action === "delete") {
    deletingId = card.dataset.id;
    deleteModal.classList.remove("hidden");
  }
});
confirmDelete.addEventListener("click", () => {
  deletePlante(deletingId);
  deletingId = null;
});
cancelDelete.addEventListener("click", () => {
  deleteModal.classList.add("hidden");
  deletingId = null;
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
  }
  if (editingId) {
    modifierPlant(editingId);
  } else {
    addPlant();
  }
});
submitFormBtn.addEventListener("submit", () => {
  planteForm.reset();
});
//open form when click on modifer
function openEditeForm(id) {
  const planetInfo = plants.find((plant) => plant.id == id);
  if (planetInfo) {
    planteForm.classList.toggle("hidden");
    planteName.value = planetInfo.name;
    formeQuantite.value = planetInfo.quantity;
    formePrice.value = planetInfo.price;
    formImgUrl.value = planetInfo.image;
    formCategorie.value = planetInfo.category;
    formExposition.value = planetInfo.exposition;
    submitFormBtn.textContent = "Confirme";
  }
}
// CRUD operation of index html
function addPlant() {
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
  planteForm.reset();
}
function modifierPlant(id) {
  const targetPlant = plants.find((plant) => plant.id == id);
  console.log(targetPlant);
  targetPlant.name = planteName.value;
  targetPlant.category = formCategorie.value;
  targetPlant.exposition = formExposition.value;
  targetPlant.price = formePrice.value;
  targetPlant.quantity = formeQuantite.value;
  targetPlant.image = formImgUrl.value;
  planteForm.classList.add("hidden");
  planteForm.reset();
  editingId = null;
  localStorage.setItem("data", JSON.stringify(plants));
  renderPlants(inventaireList, plants);
  calculateKpis(plants, referencesElements, UnitesEnStockElement, totalPrices);
}
function deletePlante(id) {
  const targetPLant = plants.findIndex((plant) => plant.id == id);
  if (targetPLant == -1) return;
  plants.splice(targetPLant, 1);
  localStorage.setItem("data", JSON.stringify(plants));
  renderPlants(inventaireList, plants);
  messageEmptyList(inventaireList, plants);
  calculateKpis(plants, referencesElements, UnitesEnStockElement, totalPrices);
  deleteModal.classList.add("hidden");
}
//
const etat = { rechercher: "", category: "toutes", order: "a" };
function filterdArray(rechercher, category, order) {
  const filterdArray = plants.filter(
    (p) =>
      p.name.toLowerCase().includes(rechercher) &&
      (category === "toutes" || category === p.category),
  );
  if (order == "a") {
    return filterdArray.sort((a, b) => a.name.localeCompare(b.name));
  } else if (order == "z") {
    return filterdArray.sort((a, b) => b.name.localeCompare(a.name));
  } else if (order == "highPrice") {
    return filterdArray.sort((a, b) => a.price - b.price);
  } else if (order == "lowestprice") {
    return filterdArray.sort((a, b) => b.price - a.price);
  } else if (order == "stock") {
    return filterdArray.sort((a, b) => b.quantity - a.quantity);
  } else {
    return filterdArray;
  }
}
inputRechercher.addEventListener("input", () => {
  etat.rechercher = inputRechercher.value;
  console.log(etat.rechercher);
  const plantesFilterd = filterdArray(
    etat.rechercher,
    etat.category,
    etat.order,
  );
  renderPlants(inventaireList, plantesFilterd);
  messageEmptyList(inventaireList, plantesFilterd);
});

selecteCategorie.addEventListener("change", () => {
  etat.category = selecteCategorie.value;
  const plantesFilterd = filterdArray(
    etat.rechercher,
    etat.category,
    etat.order,
  );
  renderPlants(inventaireList, plantesFilterd);
  messageEmptyList(inventaireList, plantesFilterd);
});
selectedSort.addEventListener("change", (e) => {
  etat.order = e.target.value;
  const plantesFilterd = filterdArray(
    etat.rechercher,
    etat.category,
    etat.order,
  );
  renderPlants(inventaireList, plantesFilterd);
  messageEmptyList(inventaireList, plantesFilterd);
});
