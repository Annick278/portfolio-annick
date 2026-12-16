const boutonMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');
const boutonHaut = document.querySelector('#haut');

// Ouvrir ou fermer le menu sur téléphone
function changerMenu(ouvert) {
    boutonMenu.setAttribute('aria-expanded', ouvert);
    boutonMenu.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
    menu.classList.toggle('ouvert', ouvert);
}

boutonMenu.addEventListener('click', () => {
    changerMenu(boutonMenu.getAttribute('aria-expanded') !== 'true');
});

// Fermer le menu après le choix d'un lien
menu.querySelectorAll('a').forEach((lien) => {
    lien.addEventListener('click', () => changerMenu(false));
});

// Fermer le menu avec la touche Échap
document.addEventListener('keydown', (evenement) => {
    if (evenement.key === 'Escape') changerMenu(false);
});

// Bouton "Retour en haut"
function afficherBoutonHaut() {
    boutonHaut.style.display = window.scrollY > 400 ? 'grid' : 'none';
}

window.addEventListener('scroll', afficherBoutonHaut);
afficherBoutonHaut();

boutonHaut.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});