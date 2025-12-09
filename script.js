//recuperer les boissons une par une
/*
let boissons = [
  {
    nom: "Coca",
    prix: 1.50,
    disponible: true,
  },
  {
    nom: "Café",
    prix: 0.90,
    disponible: true,
  },
  {
    nom: "Thé",
    prix: 0.50,
    disponible: false,
  },
  {
    nom: "Jus d'orange",
    prix: 1,
    disponible: true,
  },
  {
    nom: "Matcha",
    prix: 1.30,
    disponible: false,
  }
]

boissons .forEach(boisson => {console.log(boisson)
}); 

//creation de variable puis l'envoyer dans un tableaux si la boissons est disponible ou indisponible 

//envoyer dans un tableau disponible si disponible envoyer dans indisponible si indisponible
 
let disponibles = "";
let indisponibles = "";
 
// séparer les boissons disponibles et indisponibles

boissons.forEach(boisson => {
  if (boisson.disponible) {
    disponibles += `${boisson.nom} - ${boisson.prix} \n`;
  } else {
    indisponibles += `${boisson.nom} - ${boisson.prix} \n`;
  }
});
 
console.log(disponibles)
alert(`
    DISPONIBLES :
    ${disponibles}
 
    INDISPONIBLE :
    ${indisponibles}
    `)

//demander a l'utilisateur de choisir une boisson disponibles , indisponible , ou une autre boisson 

let choix = prompt(`Choissez une boisson :\n ${disponibles}`)
console.log(choix)

// j'ai récupéré le choix de l'utilisateur 
// si la boisson est disponible afficher le prix en alerte
/*
boissons.forEach(boisson =>{
    if(boisson.nom === choix ){
        if(boisson.disponible === true){
             alert(`pour un ${boisson.nom}  vous devez payer : ${boisson.prix}`)
        }else{
            alert(`Boisson momentanement indisponible`)
        }
       
    }else{
        alert("cette boisson n'existe pas")
    }
})
*/
// sinon si pas disponible => "boissons momentanement indisponible" 
// else : errroooooooorrrr  !!! 
/*
let prix = prompt(`mettre de l'argent:\n ${boissons.prix}`)
console.log(boissons.prix)
*/