// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigosSecretos = [];
let listaAmigos = document.getElementById("listaAmigos");
let ResultadoAmigoSecreto = document.getElementById("resultado");

function agregarAmigo() {
    let Nombre = obtenerNombre();
    if (amigosSecretos.includes(Nombre)) {
        alert("El nombre ya fue ingresado");
    } else {
        amigosSecretos.push(Nombre);
    }
    console.log(amigosSecretos);
    agregarlistaAmigos();
}

function obtenerNombre() {

    let nombre = document.getElementById("amigo").value;
    if (nombre === "") {
        alert("Por favor ingresa un nombre");
        return;
    } else {
        document.getElementById("amigo").value = "";
        return nombre;
    }

}

function agregarlistaAmigos() {
    listaAmigos.innerHTML = "";
    amigosSecretos.forEach(function (amigo) {
        let li = document.createElement("li");
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigosSecretos.length < 1) {
        alert("No hay amigos para sortear");
        ResultadoAmigoSecreto.innerHTML = "";
    } else {
        listaAmigos.innerHTML = "";
        let amigoScreto = Math.floor(Math.random() * amigosSecretos.length);
        ResultadoAmigoSecreto.innerHTML = "Tu Amigo Secreto es: " + amigosSecretos[amigoScreto];
        //eliminar registro de la lista de amigos
        amigosSecretos.splice(amigoScreto, 1);
        console.log(amigosSecretos);
    }
}