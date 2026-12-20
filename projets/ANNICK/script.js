
/* =====================================
   ANNICK - BOUTIQUE DE BEAUTÉ
   Panier et commandes WhatsApp
===================================== */

// CONFIGURATION

const numeroWhatsApp = "261328719846";
const devise = "EUR";
const clePanier = "panierANNICK";

const formatPrix = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: devise
});

// ELEMENTS HTML

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const panierCount = document.getElementById("panier-count");
const listePanier = document.getElementById("liste-panier");
const totalElement = document.getElementById("total");
const formulaire = document.getElementById("formulaire-commande");
const boutonCommander = document.getElementById("bouton-commander");

// CHARGEMENT DU PANIER

let panier = [];

try {
    const sauvegarde = localStorage.getItem(clePanier);
    const donnees = sauvegarde ? JSON.parse(sauvegarde) : [];

    if (Array.isArray(donnees)) {
        panier = donnees.filter(produit =>
            produit &&
            typeof produit.nom === "string" &&
            Number.isFinite(produit.prix) &&
            produit.prix >= 0 &&
            Number.isInteger(produit.quantite) &&
            produit.quantite > 0
        );
    }
} catch (erreur) {
    panier = [];
    console.error("Impossible de charger le panier :", erreur);
}

// SAUVEGARDER LE PANIER

function sauvegarderPanier() {
    try {
        localStorage.setItem(clePanier, JSON.stringify(panier));
    } catch (erreur) {
        console.error("Impossible de sauvegarder le panier :", erreur);
    }
}

// CALCULER LE TOTAL

function calculerTotal() {
    return panier.reduce((total, produit) => {
        return total + produit.prix * produit.quantite;
    }, 0);
}

// AJOUTER AU PANIER

function ajouterPanier(nom, prix) {

    const produit = panier.find(item => item.nom === nom);

    if (produit) {
        produit.quantite++;
    } else {
        panier.push({
            nom: nom,
            prix: prix,
            quantite: 1
        });
    }

    sauvegarderPanier();
    afficherPanier();
}

// SUPPRIMER UN PRODUIT

function supprimerProduit(nom) {

    panier = panier.filter(produit => produit.nom !== nom);

    sauvegarderPanier();
    afficherPanier();
}

// AFFICHER LE PANIER

function afficherPanier() {

    listePanier.replaceChildren();

    if (panier.length === 0) {
        listePanier.textContent = "Votre panier est vide.";
    } else {

        panier.forEach(produit => {

            const ligne = document.createElement("div");
            ligne.className = "panier-ligne";

            const nom = document.createElement("span");
            nom.textContent = `${produit.nom} × ${produit.quantite}`;

            const prix = document.createElement("strong");
            prix.textContent = formatPrix.format(
                produit.prix * produit.quantite
            );

            const bouton = document.createElement("button");
            bouton.type = "button";
            bouton.textContent = "Supprimer";
            bouton.setAttribute(
                "aria-label",
                `Supprimer ${produit.nom}`
            );

            bouton.addEventListener("click", () => {
                supprimerProduit(produit.nom);
            });

            ligne.append(nom, prix, bouton);
            listePanier.appendChild(ligne);
        });
    }

    // QUANTITÉ TOTALE

    const quantiteTotale = panier.reduce(
        (total, produit) => total + produit.quantite,
        0
    );

    panierCount.textContent = quantiteTotale;

    // PRIX TOTAL

    totalElement.textContent = formatPrix.format(calculerTotal());
}

// BOUTONS AJOUTER AU PANIER

document.querySelectorAll(".ajouter-panier").forEach(bouton => {

    bouton.addEventListener("click", () => {

        const nom = bouton.dataset.nom;
        const prix = Number(bouton.dataset.prix);

        if (!nom || !Number.isFinite(prix) || prix < 0) {
            return;
        }

        ajouterPanier(nom, prix);

        bouton.textContent = "Ajouté ✓";

        setTimeout(() => {
            bouton.textContent = "Ajouter au panier +";
        }, 1200);
    });
});

// CONTINUER LA COMMANDE

boutonCommander.addEventListener("click", () => {

    if (panier.length === 0) {
        alert("Votre panier est vide. Ajoutez d'abord un produit.");
        return;
    }

    document.getElementById("commande").scrollIntoView({
        behavior: "smooth"
    });
});

// ENVOYER LA COMMANDE SUR WHATSAPP

formulaire.addEventListener("submit", event => {

    event.preventDefault();

    if (panier.length === 0) {
        alert("Veuillez ajouter au moins un produit à votre panier.");
        return;
    }

    const nom = document.getElementById("nom-client").value.trim();
    const telephone = document.getElementById("telephone-client").value.trim();
    const adresse = document.getElementById("adresse-client").value.trim();
    const message = document.getElementById("message-client").value.trim();

    if (!nom || !telephone || !adresse) {
        alert("Veuillez compléter toutes les informations obligatoires.");
        return;
    }

    let texte = "🌿 *COMMANDE ANNICK* 🌿\n\n";

    texte += `👤 Client : ${nom}\n`;
    texte += `📞 Téléphone : ${telephone}\n`;
    texte += `📍 Adresse : ${adresse}\n\n`;

    texte += "🛍 *MES PRODUITS :*\n";

    panier.forEach(produit => {
        texte += `• ${produit.nom} x ${produit.quantite}`;
        texte += ` = ${formatPrix.format(produit.prix * produit.quantite)}\n`;
    });

    texte += `\n💰 *TOTAL : ${formatPrix.format(calculerTotal())}*\n`;

    if (message) {
        texte += `\n📝 Message : ${message}\n`;
    }

    texte += "\nMerci ANNICK pour votre confiance !";

    const lien = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texte)}`;

    window.open(lien, "_blank", "noopener,noreferrer");
});

// MENU MOBILE

menuToggle.addEventListener("click", () => {

    const ouvert = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", ouvert);

    menuToggle.setAttribute(
        "aria-label",
        ouvert ? "Fermer le menu" : "Ouvrir le menu"
    );

    menuToggle.textContent = ouvert ? "✕" : "☰";
});

// FERMER LE MENU APRÈS UN CLIC

navLinks.querySelectorAll("a").forEach(lien => {

    lien.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");

        menuToggle.textContent = "☰";
    });
});

// INITIALISATION

afficherPanier();

console.log("ANNICK - Boutique chargée avec succès !");
