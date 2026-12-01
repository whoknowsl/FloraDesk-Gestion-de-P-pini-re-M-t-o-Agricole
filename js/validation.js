export function checkErrors(errorsMsg) {
 
}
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
