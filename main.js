// Sélection du bouton

let boutonTheme = document.getElementById("boutonTheme");

// Sélection des éléments qui vont changer de couleur

let elements = document.querySelectorAll("body, header, footer");

// Le site est en mode sombre au départ

let modeClair = false;


// Changement de thème au clic

boutonTheme.addEventListener("click", function () {

    // Ajouter ou retirer la classe mode-clair

    elements.forEach(function (element) {
        element.classList.toggle("mode-clair");
    });

    // Modifier le texte du bouton

    if (modeClair === false) {
        modeClair = true;
        boutonTheme.innerHTML = "MODE SOMBRE";

    } else {
        modeClair = false;
        boutonTheme.innerHTML = "MODE CLAIR";
    }
});