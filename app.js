// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];
const lista = document.getElementById("listaAmigos");

function agregarAmigo() {
  let nombre = document.getElementById("amigo").value;
  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
  } else {
    amigos.push(nombre);
    limpiarCaja();
  }
  listaAmigosHTML();
}

function limpiarCaja() {
  document.getElementById("amigo").value = "";
}

function listaAmigosHTML() {
  lista.innerHTML = "";
  for (let i = 0; i < amigos.length; i++) {
    lista.innerHTML += `<li>${amigos[i]}</li>`;
  }
  console.log(amigos);
}

function sortearAmigo() {
  if (amigos.length !== 0) {
    let numRandom = Math.floor(Math.random() * amigos.length);
    lista.innerHTML = `El amigo secreto sorteado es ${amigos[numRandom]}`;
  }
}
