// Menu hamburger
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const ouvert = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", ouvert);

    menuToggle.setAttribute(
        "aria-label",
        ouvert ? "Fermer le menu" : "Ouvrir le menu"
    );
});

// Fermer le menu après un clic sur un lien
const liens = document.querySelectorAll(".nav-links a");

liens.forEach(function(lien) {

    lien.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    });

});

// Formulaire de réservation
const formulaire = document.getElementById("reservation-form");

const dateInput = document.getElementById("date");

const message = document.getElementById("message");

// Empêcher les dates passées
const aujourdHui = new Date();
const annee = aujourdHui.getFullYear();
const mois = String(aujourdHui.getMonth() + 1).padStart(2, "0");
const jour = String(aujourdHui.getDate()).padStart(2, "0");

dateInput.min = `${annee}-${mois}-${jour}`;

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();

    const date = dateInput.value;

    const personnes = Number(
        document.getElementById("personnes").value
    );

    if (nom === "") {
        message.textContent = "Veuillez saisir votre nom.";
        return;
    }

    if (date === "" || date < dateInput.min) {
        message.textContent = "Veuillez choisir une date valide.";
        return;
    }

    if (!Number.isInteger(personnes) ||
        personnes < 1 || personnes > 20) {

        message.textContent = "Choisissez entre 1 et 20 personnes.";
        return;
    }

    message.textContent =
        "Votre demande de réservation a été validée !";

    formulaire.reset();

});
