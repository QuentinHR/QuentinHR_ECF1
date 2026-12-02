// Fonction d'affichage de l'historique //
function displayHistory() {

    // Récupération des données //
    const history = JSON.parse(
        localStorage.getItem("imcHistory")
    ) || [];


    // Récupération de la liste HTML //
    const historyList = document.getElementById("imcHistory");


    // Vidage de la liste //
    historyList.innerHTML = "";


    // Vérification de l'existence de données //
    if (history.length === 0) {

        const li = document.createElement("li");

        li.textContent = "Aucun calcul enregistré pour le moment.";

        historyList.appendChild(li);

        return;
    }


    // Parcours de l'historique //
    history.slice().reverse().forEach(function (entry) {

        const li = document.createElement("li");

        li.textContent = `${entry.date} - IMC : ${entry.imc}`;

        historyList.appendChild(li);

    });

}


// Affichage au chargement de la page //
displayHistory();