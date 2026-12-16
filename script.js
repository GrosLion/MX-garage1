async function afficherMotos() {
    let reponse = await fetch("motos.json");
    let motos = await reponse.json();

    let template = document.querySelector("#modele-carte");
    let conteneur = document.querySelector(".carte");

    for (let moto of motos) {

        if (moto.boost == true) {

            let carte = template.content.cloneNode(true);

            carte.querySelector("img").src = moto.image;
            carte.querySelector("img").alt = moto.modele;
            carte.querySelector("h3").textContent = moto.modele;
            carte.querySelector(".cylindree").textContent = "Cylindrée : " + moto.cylindree + " cm³";
            carte.querySelector(".annee").textContent = "Année : " + moto.annee;
            carte.querySelector(".etat").textContent = "État : " + moto.etat;
            carte.querySelector(".prix").textContent = moto.prix + " €";

            conteneur.appendChild(carte);
        }
    }
}

afficherMotos();