
/* ==============================
   1. SIMULATEUR DE CREDIT
============================== */

function calculerCredit() {

    const montant = Number(
        document.getElementById("montant").value
    );

    const taux = Number(
        document.getElementById("taux").value
    );

    const duree = Number(
        document.getElementById("duree").value
    );

    const resultat = document.getElementById("resultat");
    if (!resultat) return;

    if (
        !Number.isFinite(montant) ||
        !Number.isFinite(taux) ||
        !Number.isFinite(duree) ||
        montant <= 0 ||
        taux < 0 ||
        duree <= 0
    ) {
        resultat.textContent =
            "Veuillez entrer des valeurs valides.";
        return;
    }

    const tauxMensuel = taux / 100 / 12;
    const nombreMois = duree * 12;

    let mensualite;

    if (tauxMensuel === 0) {

        mensualite = montant / nombreMois;

    } else {

        mensualite =
            montant * tauxMensuel /
            (1 - Math.pow(1 + tauxMensuel, -nombreMois));

    }

    resultat.textContent =
        "Votre mensualité estimée : " +
        mensualite.toLocaleString("fr-FR", {
            maximumFractionDigits: 0
        }) + " Ar / mois";
}


/* ==============================
   2. RESERVATION WHATSAPP
============================== */

const formulaire = document.getElementById("formulaireVisite");

if (formulaire) {

    formulaire.addEventListener("submit", function(event) {

        event.preventDefault();

        const nom = document.getElementById("nom").value.trim();
        const telephone = document.getElementById("telephone").value.trim();
        const bien = document.getElementById("bien").value;
        const date = document.getElementById("dateVisite").value;

        if (!nom || !telephone || !bien || !date) {
            alert("Veuillez remplir tous les champs.");
            return;
        }

        const message = `Bonjour AGENCE IMMOBILIÈRE ZAVA !

Je souhaite réserver une visite.

Nom : ${nom}
Téléphone : ${telephone}
Bien choisi : ${bien}
Date de visite : ${date}`;

        const numero = "261328719846";

        const url =
            "https://wa.me/" + numero +
            "?text=" + encodeURIComponent(message);

        window.open(url, "_blank", "noopener,noreferrer");

    });

}


/* ==============================
   3. GALERIE PHOTOS
============================== */

function changerPhoto(image) {

    const grandePhoto =
        document.getElementById("photoPrincipale");

    if (grandePhoto && image) {

        grandePhoto.src = image.src;
        grandePhoto.alt = image.alt;

    }

}
