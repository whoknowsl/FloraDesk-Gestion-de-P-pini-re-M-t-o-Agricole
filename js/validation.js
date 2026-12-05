export function validateName(name, message) {
  if (name.value == "") {
    message.textContent = "Merci d'entrer le nom de la plante.";
  } else if (name.value.length < 3) {
    message.textContent =
      "Le nom de la plante doit contenir au moins 3 caractères.";
  } else {
    message.textContent = "";
  }
}

export function validateQuantite(number, message) {
  const regex = /^[0-9]+$/;
  if (number.value == "") {
    message.textContent = "Veuillez entrer la quantité.";
  } else if (!regex.test(number.value)) {
    message.textContent = "Merci d'entrer un nombre valide.";
  } else {
    message.textContent = "";
  }
}

export function validatePrice(number, message) {
  const regex = /^\d+(\.\d{1,2})?$/;
  if (!regex.test(number.value)) {
    message.textContent = "Veuillez entrer un prix valide.";
  } else if (number.value == "") {
    message.textContent = "Merci d'entrer un nombre valide.";
  } else {
    message.textContent = "";
  }
}
