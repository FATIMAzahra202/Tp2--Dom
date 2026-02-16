let elements = [];
let idCounter = 1;

function ajouterElement() {

  let nom = document.getElementById("nom").value;
  let prix = document.getElementById("prix").value;
  let quantite = document.getElementById("quantite").value;

  if (nom == "" || prix == "" || quantite == "") {
    alert("Remplir tous les champs !");
    return;
  }

  let element = {
    id: idCounter,
    nom: nom,
    prix: parseInt(prix),
    quantite: parseInt(quantite)
  };

  elements.push(element);
  idCounter++;

  afficherElements();
  calculerTotal();
  annuler();
}

function afficherElements() {

  let tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  for (let i = 0; i < elements.length; i++) {

    let ligne = "<tr>";
    ligne += "<td>" + elements[i].id + "</td>";
    ligne += "<td>" + elements[i].nom + "</td>";
    ligne += "<td>" + elements[i].prix + "</td>";
    ligne += "<td>" + elements[i].quantite + "</td>";
    ligne += "<td><button onclick='supprimerElement(" + elements[i].id + ")'>Supprimer</button></td>";
    ligne += "</tr>";

    tableBody.innerHTML += ligne;
  }
}

function supprimerElement(id) {

  let nouveau = [];

  for (let i = 0; i < elements.length; i++) {
    if (elements[i].id != id) {
      nouveau.push(elements[i]);
    }
  }

  elements = nouveau;

  afficherElements();
  calculerTotal();
}

function calculerTotal() {

  let total = 0;

  for (let i = 0; i < elements.length; i++) {
    total += elements[i].prix * elements[i].quantite;
  }

  document.getElementById("total").innerHTML =
    "Total général : " + total + " DH";
}

function annuler() {
  document.getElementById("nom").value = "";
  document.getElementById("prix").value = "";
  document.getElementById("quantite").value = "";
}
