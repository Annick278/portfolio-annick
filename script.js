// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const ouvert = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", ouvert);
        menuToggle.textContent = ouvert ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((lien) => {
        lien.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

// ANNÉE DU FOOTER
const annee = document.getElementById("annee");
if (annee) {
    annee.textContent = new Date().getFullYear();
}

// ANIMATION AU SCROLL
const elementsReveal = document.querySelectorAll(
    ".projet, .competence, .service, .etape, .contact-carte, .formation-carte, .faq-item, .chiffre"
);

elementsReveal.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
    const observateur = new IntersectionObserver(
        (entrees) => {
            entrees.forEach((entree) => {
                if (entree.isIntersecting) {
                    entree.target.classList.add("visible");
                    observateur.unobserve(entree.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    elementsReveal.forEach((el) => observateur.observe(el));
} else {
    elementsReveal.forEach((el) => el.classList.add("visible"));
}

// FORMULAIRE -> WHATSAPP
const formContact = document.getElementById("formContact");

if (formContact) {
    formContact.addEventListener("submit", (e) => {
        e.preventDefault();

        const nom = document.getElementById("nom").value.trim();
        const typeProjet = document.getElementById("typeProjet").value.trim();
        const message = document.getElementById("message").value.trim();

        const texte =
            "Bonjour Annick,\n\n" +
            "Nom : " + nom + "\n" +
            "Type de projet : " + typeProjet + "\n\n" +
            message;

        const url = "https://wa.me/261328719846?text=" + encodeURIComponent(texte);
        window.open(url, "_blank", "noopener");
    });
}