// ===== Les éléments de la page =====
const boutons = document.querySelectorAll('.coup');
const details = document.querySelector('#details');
const resultat = document.querySelector('#resultat');
const texteJoueur = document.querySelector('#score-joueur');
const texteOrdi = document.querySelector('#score-ordi');
// Les trois coups possibles
const coups = ['pierre', 'feuille', 'ciseaux'];
// Chaque coup bat un autre coup
const bat = {
  pierre: 'ciseaux',
  feuille: 'pierre',
  ciseaux: 'feuille'
};
let scoreJoueur = 0;
let scoreOrdi = 0;
// Met à jour les scores sur la page
function afficherScores() {
  texteJoueur.textContent = scoreJoueur;
  texteOrdi.textContent = scoreOrdi;
}
// Joue une manche
function jouer(coupJoueur) {
  // L'ordinateur choisit au hasard
  const coupOrdi = coups[Math.floor(Math.random() * coups.length)];
  details.textContent = `Vous : ${coupJoueur} / Ordinateur : ${coupOrdi}`;
  if (coupJoueur === coupOrdi) {
    resultat.textContent = 'Égalité !';
  } else if (bat[coupJoueur] === coupOrdi) {
    scoreJoueur++;
    resultat.textContent = 'Gagné !';
  } else {
    scoreOrdi++;
    resultat.textContent = 'Perdu !';
  }
  afficherScores();
  // Relance l'animation du résultat
  resultat.classList.remove('anime');
  void resultat.offsetWidth;
  resultat.classList.add('anime');
}
// Un clic sur un bouton lance une manche
boutons.forEach((bouton) => {
  bouton.addEventListener('click', () => jouer(bouton.dataset.coup));
});
// Remet tout à zéro
document.querySelector('#reinitialiser').addEventListener('click', () => {
  scoreJoueur = 0;
  scoreOrdi = 0;
  afficherScores();
  details.textContent = 'La partie peut commencer.';
  resultat.textContent = '';
});