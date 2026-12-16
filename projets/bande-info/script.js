
// MENU MOBILE

const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

// Ouvrir et fermer le menu
menuToggle.addEventListener("click", function() {
    menu.classList.toggle("active");
});

// Fermer le menu après avoir cliqué sur un lien
const liensMenu = document.querySelectorAll(".menu a");

liensMenu.forEach(function(lien) {
    lien.addEventListener("click", function() {
        menu.classList.remove("active");
    });
});

/* FORMULAIRE WHATSAPP */

const formulaire = document.getElementById("contact-form");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const telephone = document.getElementById("telephone").value;
    const message = document.getElementById("message").value;

    const texte = `Bonjour BANDE INFO !

Nom : ${nom}
Téléphone : ${telephone}

Message : ${message}`;

    const url = "https://wa.me/261329464175?text="
        + encodeURIComponent(texte);

    window.open(url, "_blank");

});

/* RETOUR EN HAUT */

const boutonHaut = document.getElementById("retour-haut");

// Afficher le bouton après avoir descendu la page
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        boutonHaut.classList.add("visible");
    } else {
        boutonHaut.classList.remove("visible");
    }

});

// Revenir en haut après un clic
boutonHaut.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
