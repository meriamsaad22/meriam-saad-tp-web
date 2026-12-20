/* ==========================================================
   CV / Portfolio – Maryem Saad
   Fichier : cv-portfolio/js/script.js
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initialiserTheme();
  initialiserMenu();
  initialiserRetourHaut();
  initialiserCompetences();
  initialiserApparitions();
  initialiserLienActif();
  initialiserFormulaire();
  afficherAnnee();
});
/* ---------- 1. Mode sombre / clair (mémorisé dans localStorage) ---------- */
function initialiserTheme() {
  const bouton = document.getElementById("theme-toggle");
  const icone = bouton.querySelector(".theme-toggle__icone");
  const racine = document.documentElement;
  function appliquerTheme(theme) {
    racine.setAttribute("data-theme", theme);
    icone.textContent = theme === "dark" ? "\u2600" : "\u263E";
  }
  // Thème enregistré, sinon préférence du système
  const enregistre = localStorage.getItem("theme");
  const prefereSombre = window.matchMedia("(prefers-color-scheme: dark)").matches;
  appliquerTheme(enregistre || (prefereSombre ? "dark" : "light"));
  bouton.addEventListener("click", () => {
    const nouveau = racine.getAttribute("data-theme") === "dark" ? "light" : "dark";
    appliquerTheme(nouveau);
    localStorage.setItem("theme", nouveau);
  });
}
/* ---------- 2. Menu hamburger (mobile) ---------- */
function initialiserMenu() {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  function basculer(ouvrir) {
    burger.classList.toggle("ouvert", ouvrir);
    menu.classList.toggle("ouvert", ouvrir);
    burger.setAttribute("aria-expanded", String(ouvrir));
    burger.setAttribute("aria-label", ouvrir ? "Fermer le menu" : "Ouvrir le menu");
  }
  burger.addEventListener("click", () => {
    basculer(!menu.classList.contains("ouvert"));
  });
  // Ferme le menu après un clic sur un lien
  menu.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", () => basculer(false));
  });
}
/* ---------- 3. Bouton « retour en haut » ---------- */
function initialiserRetourHaut() {
  const bouton = document.getElementById("retour-haut");
  window.addEventListener("scroll", () => {
    bouton.classList.toggle("visible", window.scrollY > 400);
  });
  bouton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
/* ---------- 4. Compétences animées (étiquettes qui apparaissent une à une) ---------- */
function initialiserCompetences() {
  // Chaque étiquette reçoit un numéro : le CSS s'en sert pour décaler son animation
  document.querySelectorAll(".tags").forEach((liste) => {
    liste.querySelectorAll("li").forEach((etiquette, index) => {
      etiquette.style.setProperty("--i", index);
    });
  });
}
/* ---------- 5. Apparition progressive des blocs de la ligne de temps ---------- */
function initialiserApparitions() {
  const elements = document.querySelectorAll(".entete, .bloc");
  elements.forEach((el) => el.classList.add("apparition"));
  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          entree.target.classList.add("visible");
          observateur.unobserve(entree.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  elements.forEach((el) => observateur.observe(el));
}
/* ---------- 6. Lien actif dans la navigation ---------- */
function initialiserLienActif() {
  const sections = document.querySelectorAll("main section[id]");
  const liens = document.querySelectorAll(".navbar__menu a");
  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          liens.forEach((lien) => {
            lien.classList.toggle("actif", lien.getAttribute("href") === "#" + entree.target.id);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((section) => observateur.observe(section));
}
/* ---------- 7. Formulaire de contact avec validation côté client ---------- */
function initialiserFormulaire() {
  const formulaire = document.getElementById("form-contact");
  const succes = document.getElementById("succes");
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  // Règles de validation : renvoie un message d'erreur, ou "" si le champ est valide
  const regles = {
    nom: (valeur) => {
      if (valeur === "") return "Veuillez saisir votre nom.";
      if (valeur.length < 3) return "Le nom doit contenir au moins 3 caractères.";
      return "";
    },
    email: (valeur) => {
      if (valeur === "") return "Veuillez saisir votre adresse e-mail.";
      if (!regexEmail.test(valeur)) return "L'adresse e-mail n'est pas valide.";
      return "";
    },
    sujet: (valeur) => {
      if (valeur === "") return "Veuillez saisir un sujet.";
      return "";
        },
    message: (valeur) => {
      if (valeur === "") return "Veuillez saisir votre message.";
      if (valeur.length < 10) return "Le message doit contenir au moins 10 caractères.";
      return "";
    }
  };
  // Valide un champ et affiche (ou efface) son message d'erreur
  function validerChamp(nomChamp) {
    const champ = formulaire.elements[nomChamp];
    const conteneur = champ.closest(".champ");
    const zoneErreur = document.getElementById("erreur-" + nomChamp);
    const message = regles[nomChamp](champ.value.trim());
    zoneErreur.textContent = message;
    conteneur.classList.toggle("invalide", message !== "");
    conteneur.classList.toggle("valide", message === "");
    return message === "";
  }
  // Validation en direct quand l'utilisateur quitte ou modifie un champ
  Object.keys(regles).forEach((nomChamp) => {
    const champ = formulaire.elements[nomChamp];
    champ.addEventListener("blur", () => validerChamp(nomChamp));
    champ.addEventListener("input", () => {
      succes.textContent = "";
      if (champ.closest(".champ").classList.contains("invalide")) validerChamp(nomChamp);
    });
  });
  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    // On valide tous les champs (sans s'arrêter au premier échec)
    const resultats = Object.keys(regles).map(validerChamp);
    const toutValide = resultats.every(Boolean);
    if (!toutValide) {
      succes.textContent = "";
      const premierInvalide = formulaire.querySelector(".invalide input, .invalide textarea");
      if (premierInvalide) premierInvalide.focus();
      return;
    }
    // Pas de serveur ici : on simule l'envoi
    succes.textContent = "Merci ! Votre message a bien été envoyé.";
    formulaire.reset();
    formulaire.querySelectorAll(".champ").forEach((c) => c.classList.remove("valide", "invalide"));
  });
}
/* ---------- 8. Année courante dans le pied de page ---------- */
function afficherAnnee() {
  document.getElementById("annee").textContent = new Date().getFullYear();
}
