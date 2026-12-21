// =====================================
// MENU MOBILE
// =====================================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function fermerMenu() {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    menuToggle.textContent = "☰";
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const ouvert = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(ouvert));
        menuToggle.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
        menuToggle.textContent = ouvert ? "✕" : "☰";
    });

    // Fermer en cliquant sur un lien
    navLinks.querySelectorAll("a").forEach((lien) => {
        lien.addEventListener("click", fermerMenu);
    });

    // Fermer avec la touche Échap
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") fermerMenu();
    });

    // Fermer en cliquant en dehors du menu
    document.addEventListener("click", (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            fermerMenu();
        }
    });

    // Réinitialiser si on repasse en affichage ordinateur
    window.addEventListener("resize", () => {
        if (window.innerWidth > 700) fermerMenu();
    });
}

// =====================================
// ANNÉE DU FOOTER
// =====================================
const annee = document.getElementById("annee");
if (annee) {
    annee.textContent = new Date().getFullYear();
}

// =====================================
// ANIMATION AU SCROLL
// =====================================
const elementsReveal = document.querySelectorAll(
    ".projet, .service, .etape, .contact-carte, .faq-item"
);

const sansAnimation =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window);

elementsReveal.forEach((el) => el.classList.add("reveal"));

if (sansAnimation) {
    elementsReveal.forEach((el) => el.classList.add("visible"));
} else {
    const observateur = new IntersectionObserver(
        (entrees) => {
            entrees.forEach((entree) => {
                if (entree.isIntersecting) {
                    entree.target.classList.add("visible");
                    observateur.unobserve(entree.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    elementsReveal.forEach((el) => observateur.observe(el));
}

// =====================================
// FORMULAIRE -> WHATSAPP
// =====================================
const formContact = document.getElementById("formContact");

if (formContact) {
    formContact.addEventListener("submit", (e) => {
        e.preventDefault();

        const nom = document.getElementById("nom").value.trim();
        const typeProjet = document.getElementById("typeProjet").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!nom || !typeProjet || !message) return;

        const texte =
            "Bonjour Annick,\n\n" +
            "Nom : " + nom + "\n" +
            "Type de projet : " + typeProjet + "\n\n" +
            message;

        const url = "https://wa.me/261328719846?text=" + encodeURIComponent(texte);

        const fenetre = window.open(url, "_blank");
        if (fenetre) {
            fenetre.opener = null;
            formContact.reset();
        } else {
            // Pop-up bloqué (fréquent sur mobile) : on ouvre dans le même onglet
            window.location.href = url;
        }
    });
}