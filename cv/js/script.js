// ===== 1. Mode sombre / clair =====
const boutonTheme = document.querySelector('#theme');
function appliquerTheme(estSombre) {
  document.body.classList.toggle('sombre', estSombre);
  boutonTheme.textContent = estSombre ? 'Mode clair' : 'Mode sombre';
}
// Reprendre le choix enregistré
appliquerTheme(localStorage.getItem('theme') === 'sombre');
boutonTheme.addEventListener('click', () => {
  const estSombre = !document.body.classList.contains('sombre');
  appliquerTheme(estSombre);
  localStorage.setItem('theme', estSombre ? 'sombre' : 'clair');
});
// ===== 2. Bouton retour en haut =====
const boutonHaut = document.querySelector('#haut');
window.addEventListener('scroll', () => {
  boutonHaut.hidden = window.scrollY < 300;
});
boutonHaut.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
// ===== 3. Animation des compétences =====
const competences = document.querySelector('.competences');
// Faire apparaître les compétences quand la liste est à l'écran
const observateur = new IntersectionObserver((entrees) => {
  if (entrees[0].isIntersecting) {
    competences.classList.add('visible');
  }
});
observateur.observe(competences);
// ===== 4. Formulaire de contact =====
const formulaire = document.querySelector('#formulaire');
const succes = document.querySelector('#succes');
// Affiche le message d'erreur et dit si le champ est correct
function verifier(id, estValide, message) {
  document.querySelector(`#erreur-${id}`).textContent = estValide ? '' : message;
  return estValide;
}
formulaire.addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  succes.textContent = '';
  const nom = document.querySelector('#nom').value.trim();
  const email = document.querySelector('#email').value.trim();
  const message = document.querySelector('#message').value.trim();
  const nomValide = verifier('nom', nom.length >= 2, 'Écrivez votre nom.');
  const emailValide = verifier('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Écrivez un e
mail correct.');
  const messageValide = verifier('message', message.length >= 10, 'Écrivez au moins 10 
caractères.');
  if (nomValide && emailValide && messageValide) {
    succes.textContent = 'Le formulaire est correct. Merci !';
    formulaire.reset();
  }
});
