
/**
 * Révision du code JavaScript
 * Date : 08/01/2026
 * Auteur : Ndovoo
 */

// ===== La déclaration de variable ======
// 1. Je déclare une variable pour enregistrer le nom du village
let village = "Passamainty";

// 2. Je déclare une variable pour enregistrer le nom de chanteur préféré
const chanteurPrefere = "Babadi";

// 3. J'affiche dans la console le nom de mon chanteur
console.log(chanteurPrefere);

// 4. Je crée une variable pour enregistrer l'âge de mon chanteur
let ageChanteur = 53;

// 5. Je crée un tableau qui liste les 5 albums de mon chanteur
let album = [
    "Le chat et la souris",
    "Démocratie",
    "Babylone",
    "Maoré tropic",
    "Ampadza be"
];

// 6. J'affiche dans la console les albums N°1, N°4 et N°5
console.log(album[0]);
console.log(album[3]);
console.log(album[4]);

/**
 * 7. Je crée un disque CD sous forme d'objet. 
 * Le disque contient 1 morceau.
 * Les informations du morceau sont :
 * titre
 * nom du chanteur
 * date de sortie
 * durée
 * style de musique
 * compositeur
 * auteur
 * prix
 * lien vers Youtube
 *  */ 

let disqueCd = {
    titre : "Le chat et la souris",
    nomChanteur : "Babadi",
    dateSortie : "2016/10/29",
    duree : 3,
    style: "RNB",
    compositeur : "Bob Kira",
    auteur : "Rachid Mahamoudou",
    prix : 50,
    lienYoutube : "https://www.youtube.com/watch?v=4QFt23KCVyY"
};
// 8. J'affiche dans la console tout l'objet
console.log(disqueCd);
// 9 . J'affiche dans la console le lien vers YouTube de l'objet
console.log(disqueCd.lienYoutube);
// 10. J'affiche dans la console TOUT en MAJUSCULE le titre du morceau
console.log(disqueCd.titre.toUpperCase());
// 11 . J'affiche dans la console TOUT en minuscule le style du morceau 
console.log(disqueCd.style.toLowerCase());

// 12. Je déclare une liste de notes : 34, 26, 86, 33, 17, 68
let notes = [34, 26, 86, 33, 17, 68];
// 13. Je récupère le plus grand nombre et je l'affiche dans la console.
let maxNote = Math.max(...notes);

console.log("La plus grande note : ", maxNote);
// J'affiche dans la console le plus petit nombre
let minNote = Math.min(...notes);

console.log("Le plus petit nombre : ", minNote);

// Je crée un table de fruits
let tableauFruits = ["Manga", "Papaya", "Fenisi", "Tundra", "Sindza"];

// Je crée un table de légumes
let tableauLegumes = ["Demba", "Tamati", "Dodoki", "Bengani", "Mafana"];

// Je fusionne les tableaux de fruits et de légumes
// J'utilise le recopie à l'aide des trois points successifs sans espace
let fusionTableauxFruitsLegues = [...tableauFruits, ...tableauLegumes];
console.log("Fusion des fruits et légumes : ", fusionTableauxFruitsLegues);

// La notion de MAP
// Une MAP permet de structurer (coder) les information sous forme de couple.
// Le couple est formé d'une clé et d'une valeur cleé-valeur ou  key-value (anglais)
// MAP() est un objet
// Je vais créer une ou plusieurs instances issues de l'objet MAP()
let mapVetements = new Map([
    ["t-shirt" , 100],
    ["chemise", 200],
    ["robes", 300],
    ["salouva", 250]
]);

console.log("### mapVetements initial : ", mapVetements);

// J'utilise des Getters et Setters pour manipuler la map.
// Getter (anglais) signifie accesseurs. Il permet d'accéder à la map.
// Pour accéder, j'utilise la méthode get().
console.log("Il y a ", mapVetements.get("t-shirt"), " t-shirt");

// Setter (anglais) signifie modifieur. 
// Il permet de modifier le couple dans la map ou d'ajouter un nouveau couple
// Pour modifier, j'utilise la méthode set().
mapVetements.set("pantalon", 150);

console.log("### mapVetements modifié : ", mapVetements);

console.log("### mapVetement Taille (size) : ", mapVetements.size);
// La boucle forEach récupère chaque couple ou pair de la map
mapVetements.forEach(function(value, key) {
    console.log(key , " => ", value);
})

//La methode has() vérifie l'exitence d'une clé dans la map.
// Attention à la casse. Il faut respecter la majuscule et la minuscule. 
console.log("T-shirt existe-il ? : ", mapVetements.has("t-shirt"));

let couplesMap = mapVetements.entries();
console.log("couplesMap : ", couplesMap);

for( let couple of couplesMap) {
    console.log(couple);
}

console.log("=== Deuxième boucle For appliquée à la MAP =====");

for(let c of mapVetements.entries()){
    console.log(c);
}

// La méthode value() récupère uniquement les valeurs de la map.
let valeurs = mapVetements.values();
console.log(" valeurs Map: ", valeurs);

// La boucle for() récupère chaque valeur individuellement
console.log("Deuxième façon de récupéer les valeurs de la map ====");
for(let valeur of mapVetements.values()){
    console.log(valeur);
}