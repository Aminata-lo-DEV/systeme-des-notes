function ajouterLigneTableau(notes, moyenne, resultat) {
  const tableBody = document.getElementById("tableBody");
  const ligne = document.createElement("tr");

  // Ajouter les 5 notes
  notes.forEach(note => {
    const td = document.createElement("td");
    td.textContent = note;
    ligne.appendChild(td);
  });

  // Ajouter la moyenne
  const tdMoyenne = document.createElement("td");
  tdMoyenne.textContent = moyenne.toFixed(2);
  ligne.appendChild(tdMoyenne);

  // Ajouter le résultat avec couleur Bootstrap
  const tdResultat = document.createElement("td");
  tdResultat.textContent = resultat;
  tdResultat.classList.add(
    resultat === "ADMIS" ? "text-success" :
    resultat === "RATTRAPAGE" ? "text-warning" :
    "text-danger",
    "fw-bold"
  );
  ligne.appendChild(tdResultat);

  tableBody.appendChild(ligne);
}

// Fonction principale
document.getElementById("calculerBtn").addEventListener("click", function() {
  let notes = [];

  for (let i = 1; i <= 5; i++) {
    let note = parseFloat(prompt(`Entrez la note ${i} sur 20 :`));
    while (isNaN(note) || note < 0 || note > 20) {
      note = parseFloat(prompt(`Note invalide. Entrez la note ${i} sur 20 :`));
    }
    notes.push(note);
  }

  const somme = notes.reduce((acc, val) => acc + val, 0);
  const moyenne = somme / notes.length;

  let resultat = "";
  if (moyenne >= 10) {
    resultat = "ADMIS";
  } else if (moyenne >= 8) {
    resultat = "RATTRAPAGE";
  } else {
    resultat = "ECHEC";
  }

  ajouterLigneTableau(notes, moyenne, resultat);

  let historique = JSON.parse(localStorage.getItem("historique")) || [];
  historique.push({ notes, moyenne: moyenne.toFixed(2), resultat });
  localStorage.setItem("historique", JSON.stringify(historique));
});

// Chargement du localStorage
window.addEventListener("load", function() {
  const historique = JSON.parse(localStorage.getItem("historique")) || [];
  historique.forEach(entree => {
    ajouterLigneTableau(entree.notes, parseFloat(entree.moyenne), entree.resultat);
  });
});




