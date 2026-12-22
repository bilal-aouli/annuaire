
async function chargerPays(region) {
  const message = document.querySelector("#message");
  try {
    const reponse = await fetch(`https://countries.dev/region/${region}`);
    console.log("Statut :", reponse.status);
    const donnees = await reponse.json();
    console.log(donnees);
    message.textContent = `Fetch OK : ${donnees.length} pays`;
  } catch (erreur) {
    console.error(erreur);
    message.textContent = `Erreur : ${erreur.message}`;
  }
}

chargerPays("Africa");