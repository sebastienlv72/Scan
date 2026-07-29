// =====================================
// ScamDetect AI Pro
// Adaptation des messages
// =====================================


function adapterMessage(message){


let ton =
document.getElementById("ton").value;



let contexte =
document.getElementById("contexte").value;



let debut="";



// Choix du ton

if(ton==="doux"){

debut=
"J'espère que tu comprendras ma démarche. ";

}


if(ton==="normal"){

debut=
"Je préfère vérifier quelques points avant de continuer. ";

}



if(ton==="ferme"){

debut=
"Par prudence, je préfère être clair sur ce point. ";

}




// Adaptation contexte

if(contexte==="premier"){

message =
"On apprend juste à se connaître. "
+ message;

}


if(contexte==="relation"){

message =
"Comme nous échangeons depuis quelque temps, "
+ message;

}


if(contexte==="doute"){

message =
"J'ai besoin d'être rassuré. "
+ message;

}


if(contexte==="argent"){

message =
"Avant toute question financière, "
+ message;

}



return debut + message;


}