// Sélection des éléments du thème

let boutonTheme = document.getElementById("boutonTheme");
let elements = document.querySelectorAll("body, header, footer");

let modeClair = false;


// Récupération du thème enregistré

if (localStorage.getItem("modeClair") === "true") {

    modeClair = true;

    elements.forEach(function (element) {
        element.classList.add("mode-clair");
    });

    boutonTheme.innerHTML = "MODE SOMBRE";
}


// Changement de thème au clic

boutonTheme.addEventListener("click", function () {

    elements.forEach(function (element) {
        element.classList.toggle("mode-clair");
    });

    if (modeClair === false) {

        modeClair = true;
        boutonTheme.innerHTML = "MODE SOMBRE";

    } else {

        modeClair = false;
        boutonTheme.innerHTML = "MODE CLAIR";
    }

    localStorage.setItem("modeClair", modeClair);
});


// Sélection des éléments du menu

let boutonMenu = document.getElementById("boutonMenu");
let menuLateral = document.getElementById("menuLateral");

let menuOuvert = false;


// Ouverture et fermeture du menu

boutonMenu.addEventListener("click", function () {

    menuLateral.classList.toggle("ouvert");

    if (menuOuvert === false) {

        menuOuvert = true;
        boutonMenu.innerHTML = "× FERMER";

    } else {

        menuOuvert = false;
        boutonMenu.innerHTML = "☰ MENU";
    }
});


// Sélection des onglets

let boutonsTabs = document.querySelectorAll(".boutonTab");
let contenusTabs = document.querySelectorAll(".contenuTab");


// Changement d'onglet

function afficherTab(numero) {

    // Masquer les contenus

    contenusTabs.forEach(function (contenu) {
        contenu.classList.remove("visible");
    });

    boutonsTabs.forEach(function (bouton) {
        bouton.classList.remove("actif");
    });

    // Afficher l'onglet sélectionné

    contenusTabs[numero].classList.add("visible");
    boutonsTabs[numero].classList.add("actif");
}