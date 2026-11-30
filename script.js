// Paramétrage du formulaire //

const imcForm = document.getElementById("IMCform");

imcForm.addEventListener("submit", getIMC);


// Fonction de calcul de l'IMC //

function getIMC(event) {

    // Empêcher le rechargement du formulaire //

    event.preventDefault();


    // Récupération des inputs //

    const weight = Number(document.getElementById("weight").value);

    const height = Number(document.getElementById("height").value);


    // Vérification des données //

    if (weight <= 0 || height <= 0) {

        alert("Veuillez entrer des valeurs valides.");

        return;
    }


    // Calcul de l'IMC //

    const imc = weight / (height * height);


    // Affichage de l'IMC //

    document.getElementById("imcValue").textContent = imc.toFixed(2);


    // Récupération de la date //

    const today = new Date();


    // Affichage de la date //

    document.getElementById("updateDate").textContent =
        today.toLocaleDateString("fr-FR");

}