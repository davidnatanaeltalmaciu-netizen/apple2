console.log("Il sito NovaTech è pronto!");

// Esempio: cambia il colore dell'header quando clicchi
document.addEventListener("DOMContentLoaded", () => {
const header = document.querySelector("header");
header.addEventListener("click", () => {
header.style.backgroundColor = "#ccc";
});
});