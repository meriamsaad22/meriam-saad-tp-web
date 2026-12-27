// ===== Les unités =====
// facteur = valeur d'une unité dans l'unité de base (mètre ou kilogramme)
const unites = {
  longueur: { 'Mètre': 1, 'Kilomètre': 1000, 'Centimètre': 0.01, 'Mile': 1609.344 },
  masse: { 'Kilogramme': 1, 'Gramme': 0.001, 'Tonne': 1000, 'Livre': 0.45359237 },
  temperature: { 'Celsius': null, 'Fahrenheit': null, 'Kelvin': null }
};
// ===== Les éléments de la page =====
const formulaire = document.querySelector('#formulaire');
const categorie = document.querySelector('#categorie');
const valeur = document.querySelector('#valeur');
const depart = document.querySelector('#depart');
const arrivee = document.querySelector('#arrivee');
const erreur = document.querySelector('#erreur');
const resultat = document.querySelector('#resultat');
// Remplit les deux listes selon la catégorie
function remplirListes() {
  const noms = Object.keys(unites[categorie.value]);
  depart.replaceChildren(...noms.map((nom) => new Option(nom)));
  arrivee.replaceChildren(...noms.map((nom) => new Option(nom)));
  arrivee.selectedIndex = 1;
}
// La température a des formules spéciales : on passe par les degrés Celsius
function convertirTemperature(nombre, de, vers) {
  let celsius = nombre;
  if (de === 'Fahrenheit') celsius = (nombre - 32) * 5 / 9;
  if (de === 'Kelvin') celsius = nombre - 273.15;
  if (vers === 'Fahrenheit') return celsius * 9 / 5 + 32;
  if (vers === 'Kelvin') return celsius + 273.15;
  return celsius;
}
// Calcule et affiche le résultat
function convertir() {
  // Accepte la virgule ou le point
  const texte = valeur.value.trim().replace(',', '.');
  const nombre = Number(texte);
  erreur.textContent = '';
  resultat.textContent = '—';
  if (texte === '') {
    erreur.textContent = 'Écrivez une valeur.';
    return;
  }
  if (!Number.isFinite(nombre)) {
    erreur.textContent = 'La valeur doit être un nombre.';
    return;
  }
  let total;
  if (categorie.value === 'temperature') {
    total = convertirTemperature(nombre, depart.value, arrivee.value);
  } else {
    const facteurs = unites[categorie.value];
    total = nombre * facteurs[depart.value] / facteurs[arrivee.value];
  }
  // 4 chiffres après la virgule au maximum
  const arrondi = total.toLocaleString('fr-FR', { maximumFractionDigits: 4 });
  resultat.textContent = `${arrondi} ${arrivee.value}`;
}
// ===== Les événements =====
categorie.addEventListener('change', () => {
  remplirListes();
  convertir();
});
valeur.addEventListener('input', convertir);
depart.addEventListener('change', convertir);
arrivee.addEventListener('change', convertir);
// Inverse les deux unités
document.querySelector('#inverser').addEventListener('click', () => {
  [depart.value, arrivee.value] = [arrivee.value, depart.value];
  convertir();
});
// La touche Entrée ne recharge pas la page
formulaire.addEventListener('submit', (evenement) => evenement.preventDefault());
remplirListes();