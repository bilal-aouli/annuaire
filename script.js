// ===== Préparation =====
const liste = document.querySelector("#liste");
const message = document.querySelector("#message");
const filtre = document.querySelector("#filtre");
const tri = document.querySelector("#tri");
const detail = document.querySelector("#detail");
const nomsPays = new Intl.DisplayNames(["fr"], { type: "region" });
let pays = [];
let favoris = JSON.parse(localStorage.getItem("favoris")) || [];

// ===== Étape 10h30 : fetch et console.log =====
// ===== Étape 13h00 : les trois états et localStorage =====
async function chargerPays(region) {
  localStorage.setItem("continent", region); // mémoriser

  // État 1 : chargement
  pays = [];
  liste.replaceChildren();
  message.style.color = "";
  message.textContent = "Chargement…";

  try {
    const reponse = await fetch(`https://countries.dev/region/${region}`);
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const donnees = await reponse.json();
    console.log(donnees);
    console.log(Object.keys(donnees[0])); // noms des propriétés

    pays = donnees.map(p => ({
      code: p.alpha2Code,
      nom: nomsPays.of(p.alpha2Code),
      capitale: p.capital || "Aucune",
      population: p.population || 0
    }));
    afficher(); // État 2 : succès
  } catch (erreur) {
    console.error(erreur); // État 3 : erreur
    message.style.color = "red";
    message.textContent = "Erreur de chargement. Réessayez.";
  }
}

// ===== Étape 11h15 : créer une carte =====
function creerCarte(p) {
  const carte = document.createElement("article");
  carte.className = "carte";
  const favori = favoris.includes(p.code);
  carte.innerHTML = `
    <img src="https://flagcdn.com/w320/${p.code.toLowerCase()}.png" alt="Drapeau : ${p.nom}">
    <h2>${p.nom}</h2>
    <p>Capitale : ${p.capitale}</p>
    <p>Population : ${p.population.toLocaleString("fr-FR")}</p>
    <button class="etoile" aria-label="Favori">${favori ? "★" : "☆"}</button>`;

  // Bonus : favoris
  carte.querySelector(".etoile").addEventListener("click", e => {
    e.stopPropagation(); // ne pas ouvrir le détail
    favoris = favori ? favoris.filter(c => c !== p.code) : [...favoris, p.code];
    localStorage.setItem("favoris", JSON.stringify(favoris));
    afficher();
  });

  // Bonus : ouvrir le détail
  carte.addEventListener("click", () => ouvrirDetail(p.code));
  return carte;
}

// ===== Étape 11h15 : liste, filtre et tri (sans nouveau fetch) =====
function afficher() {
  if (pays.length === 0) return;
  const texte = filtre.value.toLowerCase();
  const resultat = pays
    .filter(p => p.nom.toLowerCase().includes(texte))
    .sort((a, b) => tri.value === "population"
      ? b.population - a.population
      : a.nom.localeCompare(b.nom, "fr"));
  liste.replaceChildren(...resultat.map(creerCarte));
  message.textContent = `${resultat.length} pays affichés`; // Bonus : compteur
}

// ===== Bonus : détail d'un pays =====
async function ouvrirDetail(code) {
  const langues = document.querySelector("#langues");
  const monnaie = document.querySelector("#monnaie");
  const superficie = document.querySelector("#superficie");
  detail.querySelector("h2").textContent = nomsPays.of(code);
  langues.textContent = "Chargement…";
  monnaie.textContent = superficie.textContent = "";
  detail.showModal();

  try {
    const reponse = await fetch(`https://countries.dev/alpha/${code}`);
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const p = await reponse.json();
    langues.textContent = "Langues : " + (p.languages || []).map(l => l.name).join(", ");
    monnaie.textContent = "Monnaie : " + (p.currencies || []).map(m => m.name).join(", ");
    superficie.textContent = p.area
      ? `Superficie : ${p.area.toLocaleString("fr-FR")} km²`
      : "Superficie : non renseignée";
  } catch (erreur) {
    console.error(erreur);
    langues.textContent = "Erreur de chargement du détail.";
  }
}

// ===== Événements =====
document.querySelectorAll("[data-region]").forEach(bouton =>
  bouton.addEventListener("click", () => chargerPays(bouton.dataset.region)));
filtre.addEventListener("input", afficher);
tri.addEventListener("change", afficher);

// ===== Étape 13h00 : dernier continent mémorisé =====
const dernier = localStorage.getItem("continent");
if (dernier) chargerPays(dernier);