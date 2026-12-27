// ===== Menu hamburger =====
const boutonMenu = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');
// Ouvrir ou fermer le menu au clic
boutonMenu.addEventListener('click', () => {
  const estOuvert = menu.classList.toggle('ouvert');
  boutonMenu.setAttribute('aria-expanded', estOuvert);
});
// Fermer le menu après le choix d'un lien
menu.addEventListener('click', (evenement) => {
  if (evenement.target.tagName === 'A') {
    menu.classList.remove('ouvert');
    boutonMenu.setAttribute('aria-expanded', false);
  }
});
// ===== Formulaire de réservation =====
const formulaire = document.querySelector('#formulaire');
const champNom = document.querySelector('#nom');
const champDate = document.querySelector('#date');
const champPersonnes = document.querySelector('#personnes');
const succes = document.querySelector('#succes');
// Date d'aujourd'hui au format AAAA-MM-JJ
function dateDuJour() {
  const d = new Date();
  const mois = String(d.getMonth() + 1).padStart(2, '0');
  const jour = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mois}-${jour}`;
}
// Empêche de choisir une date passée dans le calendrier
champDate.min = dateDuJour();
// Affiche le message sous un champ et dit si le champ est correct
function verifier(id, estValide, message) {
  document.querySelector(`#erreur-${id}`).textContent = estValide ? '' : message;
  return estValide;
}
formulaire.addEventListener('submit', (evenement) => {
  // Empêche le rechargement de la page
  evenement.preventDefault();
  succes.textContent = '';
  const nom = champNom.value.trim();
  const date = champDate.value;
  const personnes = Number(champPersonnes.value);
  const nomValide = verifier('nom', nom.length >= 2, 'Écrivez votre nom (2 lettres au minimum).
');
  const dateValide = verifier('date', date !== '' && date >= dateDuJour(), 'Choisissez une date 
à partir d\'aujourd\'hui.');
  const personnesValide = verifier('personnes', Number.isInteger(personnes) && personnes >= 1 
&& personnes <= 12, 'Entrez un nombre entre 1 et 12.');
  if (nomValide && dateValide && personnesValide) {
    succes.textContent = `Merci ${nom}, votre demande pour ${personnes} personne(s) est bien 
notée.`;
    formulaire.reset();
  }
})