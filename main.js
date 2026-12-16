// Sélection du bouton et des éléments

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

    // Sauvegarde du thème choisi

    localStorage.setItem("modeClair", modeClair);
});