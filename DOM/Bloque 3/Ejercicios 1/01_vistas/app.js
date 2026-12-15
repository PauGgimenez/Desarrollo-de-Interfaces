// 01 · Pedidos de imprenta — Aprendizaje
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const botonAnadir = document.querySelector("#anadir");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");

function abrirFicha() {
  // TODO 1. Usa hidden en las dos vistas para dejar visible solo la ficha.
  vistaListado.hidden = true;
  vistaFormulario.hidden = false;
}

function cancelarFicha() {
  // TODO 2. Limpia con reset() y vuelve a mostrar solo la vista inicial.
  formulario.reset();
  vistaListado.hidden = false;
  vistaFormulario.hidden = true;
}

// TODO 3. Conecta el click de cada botón con su función.
// Al registrar un callback, escribe su nombre sin paréntesis.

// Aquí todavía no hay guardado. Evitamos que Intro recargue la página.
botonAnadir.addEventListener("click", () => abrirFicha());
botonCancelar.addEventListener("click", () => cancelarFicha())
formulario.addEventListener("submit", (evento) => preventDefault(evento));
