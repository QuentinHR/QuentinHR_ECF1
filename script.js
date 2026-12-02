// Récupération du dernier IMC enregistré
function displayLastIMC() {

    const history = JSON.parse(localStorage.getItem("imcHistory")) || [];

    const imcValue = document.getElementById("imcValue");
    const updateDate = document.getElementById("updateDate");

    if (!imcValue || !updateDate) return;

    if (history.length === 0) {
        imcValue.textContent = "Aucun calcul enregistré";
        updateDate.textContent = "-";
        return;
    }

    // Récupération du dernier calcul
    const lastIMC = history[history.length - 1];

    imcValue.textContent = lastIMC.imc.toFixed(2);
    updateDate.textContent = lastIMC.date;
}


// Paramétrage du formulaire
const imcForm = document.getElementById("IMCform");

if (imcForm) {

    imcForm.addEventListener("submit", getIMC);

}


// Fonction de calcul de l'IMC
function getIMC(event) {

    event.preventDefault();

    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height").value);

    // Vérification des données
    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        alert("Veuillez entrer des valeurs valides.");
        return;
    }

    // Calcul de l'IMC
    const imc = weight / (height * height);

    const today = new Date();
    const date = today.toLocaleDateString("fr-FR");

    // Création de l'objet
    const newIMC = {
        date: date,
        imc: Number(imc.toFixed(2))
    };

    // Récupération de l'historique
    let history = JSON.parse(localStorage.getItem("imcHistory")) || [];

    // Suppression de l'ancien calcul du jour s'il existe
    history = history.filter(entry => entry.date !== date);

    // Ajout du nouveau calcul en dernière position
    history.push(newIMC);

    // Conservation des 5 derniers IMC
    history = history.slice(-5);

    // Sauvegarde
    localStorage.setItem("imcHistory", JSON.stringify(history));

    // Actualisation de l'affichage
    displayLastIMC();
    calculateDifference();
}

//Calcul de différence entre les deux derniers IMC//


function calculateDifference() {

    const history = JSON.parse(localStorage.getItem("imcHistory")) || [];

    const imcDifference = document.getElementById("imcDifference");

    if (!imcDifference) return;

    if (history.length < 2) {
        imcDifference.textContent = "Pas assez de données pour calculer la différence.";
        return;
    }

    const lastIMC = history[history.length - 1].imc;
    const secondLastIMC = history[history.length - 2].imc;

    const difference = lastIMC - secondLastIMC;

    imcDifference.textContent = difference > 0
        ? `+ ${difference.toFixed(2)}`
        : difference < 0
            ? `- ${Math.abs(difference).toFixed(2)}`
            : "0.00";
}


// Affichage automatique au chargement de la page
displayLastIMC();
calculateDifference();