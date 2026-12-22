
async function chargerPays(region) {
  const message = document.querySelector("#message");
  try {
    const reponse = await fetch(`https://countries.dev/region/${region}`);
    console.log("Statut :", reponse.status);
    const donnees = await reponse.json();
    console.log(donnees);
<<<<<<< HEAD
    message.textContent = `Fetch OK : ${donnees.length} pays`;
=======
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
   <button class="etoile" aria-label="Favori" aria-pressed="${favori}"><svg viewBox="0 0 24 24"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/></svg></button>`;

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
>>>>>>> 6472ad9 (Détail et design)
  } catch (erreur) {
    console.error(erreur);
    message.textContent = `Erreur : ${erreur.message}`;
  }
}

chargerPays("Africa");