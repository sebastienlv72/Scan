// ==========================================
// ScamDetect AI Pro
// app.js - Version JSON dynamique
// ==========================================


let messages = {};

let messagesUtilises = [];

let historique = JSON.parse(
    localStorage.getItem("historique")
) || [];

let favoris = JSON.parse(
    localStorage.getItem("favoris")
) || [];

let compteur =
localStorage.getItem("compteur") || 0;


let baseChargee = false;



// ==========================================
// Chargement du fichier JSON
// ==========================================

fetch("data/messages.json")

.then(response => {


    if(!response.ok){

        throw new Error(
            "Impossible de charger messages.json"
        );

    }


    return response.json();


})


.then(data => {


    messages = data;


    baseChargee = true;


    remplirCategories();


    afficherHistorique();


    afficherFavoris();


    console.log(
        "Base chargée avec succès",
        messages
    );


})


.catch(error => {


    console.error(error);


    alert(
        "Erreur de chargement de la base de messages"
    );


});




// ==========================================
// Création automatique du menu catégories
// ==========================================

function remplirCategories(){


    let select =
    document.getElementById("categorie");


    select.innerHTML="";


    Object.keys(messages)
    .forEach(categorie=>{


        let option =
        document.createElement("option");


        option.value=categorie;


        option.textContent =
        categorie.charAt(0).toUpperCase()
        +
        categorie.slice(1);


        select.appendChild(option);


    });


}




// ==========================================
// Génération message
// ==========================================

function genererMessage(){


    if(!baseChargee){

        alert(
            "Chargement de la base en cours..."
        );

        return;

    }



    let categorie =
    document.getElementById(
        "categorie"
    ).value;



    let liste =
    messages[categorie];



    let disponibles =
    liste.filter(
        message =>
        !messagesUtilises.includes(message)
    );



    if(disponibles.length===0){


        messagesUtilises=[];


        disponibles=liste;


    }



    let message =
    disponibles[
        Math.floor(
            Math.random()
            *
            disponibles.length
        )
    ];



    messagesUtilises.push(message);



    // Adaptation du style

    if(typeof adapterMessage === "function"){

        message =
        adapterMessage(message);

    }



    afficherMessage(message);



    compteur++;


    localStorage.setItem(
        "compteur",
        compteur
    );


}




// ==========================================
// Affichage
// ==========================================

function afficherMessage(message){


    document.getElementById(
        "resultat"
    ).value = message;


    ajouterHistorique(message);


}




// ==========================================
// Copier
// ==========================================

function copierMessage(){


    let texte =
    document.getElementById(
        "resultat"
    ).value;



    navigator.clipboard.writeText(texte)


    .then(()=>{


        alert(
            "Message copié ✔"
        );


    });


}





// ==========================================
// Favoris
// ==========================================

function favori(){


    let message =
    document.getElementById(
        "resultat"
    ).value;



    if(
        message &&
        !favoris.includes(message)
    ){


        favoris.push(message);



        localStorage.setItem(
            "favoris",
            JSON.stringify(favoris)
        );



        afficherFavoris();


        alert(
            "Ajouté aux favoris ⭐"
        );


    }


}




// ==========================================
// Historique
// ==========================================

function ajouterHistorique(message){


    historique.unshift(message);



    if(historique.length>30){

        historique.pop();

    }



    localStorage.setItem(
        "historique",
        JSON.stringify(historique)
    );


    afficherHistorique();


}




function afficherHistorique(){


    let bloc =
    document.getElementById(
        "historique"
    );


    if(!bloc){

        return;

    }



    bloc.innerHTML="";



    historique.forEach(message=>{


        let div =
        document.createElement("div");


        div.className="message";


        div.textContent=message;


        bloc.appendChild(div);


    });


}





// ==========================================
// Favoris affichage
// ==========================================

function afficherFavoris(){


    let bloc =
    document.getElementById(
        "listeFavoris"
    );


    if(!bloc){

        return;

    }



    bloc.innerHTML="";



    favoris.forEach(message=>{


        let div =
        document.createElement("div");


        div.className="message";


        div.textContent=message;


        bloc.appendChild(div);


    });


}




// ==========================================
// Recherche
// ==========================================

function rechercher(){


    let texte =
    document.getElementById(
        "recherche"
    )
    .value
    .toLowerCase();



    let resultat =
    historique.filter(
        message =>
        message
        .toLowerCase()
        .includes(texte)
    );



    let bloc =
    document.getElementById(
        "historique"
    );


    bloc.innerHTML="";



    resultat.forEach(message=>{


        let div =
        document.createElement("div");


        div.className="message";


        div.textContent=message;


        bloc.appendChild(div);


    });


}





// ==========================================
// Message suivant
// ==========================================

function suivant(){

    genererMessage();

}