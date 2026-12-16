// 01 · Biblioteca de aula — Guía paso a paso
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const botonAnadir = document.querySelector("#anadir");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");
const avisoFormulario = document.querySelector("#aviso-formulario");
const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Género».
const registros = [
  { id: 1, nombre: "Momo", categoria: "Novela" },
  { id: 3, nombre: "Una habitación propia", categoria: "Ensayo" },
  { id: 5, nombre: "Rimas", categoria: "Poesía" }
];
let siguienteId = 7;

function actualizarListado() {
  // TODO 1. Limpia el tbody. Recorre registros con for...of.
  // Crea tr y td, asigna textContent y únelos con append.
  // Utiliza estadoListado para mostrar el total o avisar si está vacío.
}

function abrirFormulario() {
  // TODO 2. Alterna las vistas con hidden.
}

function volverAlListado() {
  // TODO 3. Usa reset(), borra el aviso y deja visible el listado.
}

function guardarLibro(evento) {
  // TODO 4. Evita la recarga, lee los campos y valida antes de guardar.
  // Si faltan datos, muestra el aviso y termina con return.
  // Añade el objeto con push, avanza siguienteId y actualiza la pantalla.
}

// TODO 5. Conecta los dos click y el submit. Dibuja la biblioteca al iniciar.
