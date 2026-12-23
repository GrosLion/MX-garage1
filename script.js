async function afficherMotos() {
    let page = document.body.id;
    let reponse = await fetch("motos.json");
    let motos = await reponse.json();

    let template = document.querySelector("#modele-carte");
    let conteneur = document.querySelector(".carte");
    let delai = 0;
    let anciennesCartes = document.querySelectorAll(".carte .template");

    for (let carte of anciennesCartes) {
        carte.remove();
    }

    if (document.body.id == "boutique") {
        trierMotos(motos);
    }

    for (let moto of motos) {

        if (moto.boost == true || page == "boutique") {

            let carte = template.content.cloneNode(true);

            carte.querySelector("img").src = moto.image;
            carte.querySelector("img").alt = moto.modele;
            carte.querySelector("h3").textContent = moto.modele;
            carte.querySelector(".cylindree").textContent = "Cylindrée : " + moto.cylindree + " cm³";
            carte.querySelector(".annee").textContent = "Année : " + moto.annee;
            carte.querySelector(".etat").textContent = "État : " + moto.etat;
            if (moto.boost == true) {
                let ancienPrix = Math.round(moto.prix / 0.9);
                carte.querySelector(".ancien_prix").textContent = ancienPrix + " €";
            }

            carte.querySelector(".prix_actuel").textContent = moto.prix + " €";

            carte.querySelector(".template").style.animationDelay = delai + "s";
            delai += 0.15;
            carte.querySelector("button").addEventListener("click", function () {
                popup.showModal();
            });
            conteneur.appendChild(carte);
        }
    }
}

function trierMotos(motos) {
    let tri = document.querySelector("#tri").value;

    if (tri == "prixCroissant") {
        motos.sort((a, b) => a.prix - b.prix);
    }

    if (tri == "prixDecroissant") {
        motos.sort((a, b) => b.prix - a.prix);
    }

    if (tri == "ccCroissant") {
        motos.sort((a, b) => a.cylindree - b.cylindree);
    }

    if (tri == "ccDecroissant") {
        motos.sort((a, b) => b.cylindree - a.cylindree);
    }

    if (tri == "neuf") {
        motos.sort((a, b) => a.etat.localeCompare(b.etat));
    }

    if (tri == "occasion") {
        motos.sort((a, b) => b.etat.localeCompare(a.etat));
    }
}

afficherMotos();
if (document.body.id == "boutique") {
    document.querySelector("#tri").addEventListener("change", afficherMotos);
}

let popup = document.querySelector("#popup");
let fermer = document.querySelector("#fermer");

fermer.addEventListener("click", function () {
    popup.close();
});