// 04 · Agenda de visitas — Aprendizaje
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const lista = document.querySelector("#destinos");

// Datos en memoria.
const destinos = [
  "Museo de Ciencias",
  "Archivo municipal",
  "Jardín botánico",
  "Teatro Principal",
  "Obervatorio"
];

function mostrarDestinos() {
  for (const destino of destinos) {
    const elementoLista = document.createElement("li");
    elementoLista.textContent = destino;

    lista.append(elementoLista);
  }
}

mostrarDestinos();
