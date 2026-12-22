const liste = document.querySelector("#liste");
const message = document.querySelector("#message");
const filtre = document.querySelector("#filtre");
const tri = document.querySelector("#tri");
const nomsPays = new Intl.DisplayNames(["fr"], { type: "region" });
let pays = [];

// Charger les pays d'un continent
async function chargerPays(region) {
  const reponse = await fetch(`https://countries.dev/region/${region}`);
  const donnees = await reponse.json();
   console.log(donnees);
  console.log(Object.keys(donnees[0]));
  pays = donnees.map(p => ({
    code: p.alpha2Code,
    nom: nomsPays.of(p.alpha2Code),
    capitale: p.capital || "Aucune",
    population: p.population || 0
  }));
  afficher();
}

// Créer la carte d'un pays
function creerCarte(p) {
  const carte = document.createElement("article");
  carte.className = "carte";
  carte.innerHTML = `
    <img src="https://flagcdn.com/w320/${p.code.toLowerCase()}.png" alt="Drapeau : ${p.nom}">
    <h2>${p.nom}</h2>
    <p>Capitale : ${p.capitale}</p>
    <p>Population : ${p.population.toLocaleString("fr-FR")}</p>`;
  return carte;
}

// Filtrer et trier sans nouveau fetch
function afficher() {
  const texte = filtre.value.toLowerCase();
  const resultat = pays
    .filter(p => p.nom.toLowerCase().includes(texte))
    .sort((a, b) => tri.value === "population"
      ? b.population - a.population
      : a.nom.localeCompare(b.nom, "fr"));
  liste.replaceChildren(...resultat.map(creerCarte));
  message.textContent = "";
}

document.querySelectorAll("[data-region]").forEach(bouton =>
  bouton.addEventListener("click", () => chargerPays(bouton.dataset.region)));
filtre.addEventListener("input", afficher);
tri.addEventListener("change", afficher);