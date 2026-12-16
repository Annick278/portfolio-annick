
// ================================
// 1. MENU MOBILE
// ================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


// ================================
// 2. CARROUSEL DES CRÉATIONS
// ================================

const productTrack = document.getElementById("productTrack");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

nextBtn.addEventListener("click", function () {
    productTrack.scrollBy({
        left: productTrack.clientWidth * 0.85,
        behavior: "smooth"
    });
});

prevBtn.addEventListener("click", function () {
    productTrack.scrollBy({
        left: -productTrack.clientWidth * 0.85,
        behavior: "smooth"
    });
});


// ================================
// 3. DATE MINIMUM
// ================================

const cakeDate = document.getElementById("cakeDate");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

cakeDate.min = localToday;


// ================================
// 4. FORMULAIRE WHATSAPP
// ================================

const orderForm = document.getElementById("orderForm");
const feedback = document.getElementById("formFeedback");

orderForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const date = cakeDate.value;
    const parts = document.getElementById("cakeParts").value;
    const type = document.getElementById("cakeType").value;
    const flavor = document.getElementById("cakeFlavor").value;
    const message = document.getElementById("cakeMessage").value.trim();

    if (!name || !phone || !date || !parts || !type || !flavor) {
        feedback.textContent = "Veuillez remplir tous les champs obligatoires.";
        return;
    }

    if (Number(parts) < 1) {
        feedback.textContent = "Le nombre de parts doit être supérieur à zéro.";
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");

    if (selectedDate < new Date(localToday + "T00:00:00")) {
        feedback.textContent = "Veuillez choisir une date future.";
        return;
    }

    const whatsappMessage =
        "Bonjour STESCIE ! Je souhaite demander un devis pour un gâteau.%0A%0A" +
        "*Nom :* " + encodeURIComponent(name) + "%0A" +
        "*Téléphone :* " + encodeURIComponent(phone) + "%0A" +
        "*Date souhaitée :* " + encodeURIComponent(date) + "%0A" +
        "*Nombre de parts :* " + encodeURIComponent(parts) + "%0A" +
        "*Type de gâteau :* " + encodeURIComponent(type) + "%0A" +
        "*Parfum :* " + encodeURIComponent(flavor) + "%0A" +
        "*Personnalisation :* " + encodeURIComponent(message || "Aucune précision");

    const whatsappURL =
        "https://wa.me/261328719846?text=" + whatsappMessage;

    feedback.textContent = "Votre demande est prête. Ouverture de WhatsApp...";

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});


// ================================
// 5. ANNÉE AUTOMATIQUE
// ================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();
