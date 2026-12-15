// 07 · Agenda de talleres — Cierre de grupo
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

// Datos en memoria. La propiedad categoria corresponde a la columna «Aula».
const registros = [
  { id: 1, nombre: "Encuadernación", categoria: "Aula 1" },
  { id: 3, nombre: "Fotografía", categoria: "Aula 2" }
];
let siguienteId = 5;

function mostrarFormulario() {
  vistaListado.hidden = true;
  vistaFormulario.hidden = false;
  campoNombre.focus();
}

function volverAlListado() {
  formulario.reset();
  avisoFormulario.textContent = "";
  vistaFormulario.hidden = true;
  vistaListado.hidden = false;
}

function actualizarListado() {
  // TODO. Dibuja la tabla completa y actualiza el total o el mensaje de agenda vacía.
}

function guardarRegistro(evento) {
  evento.preventDefault();
  const nombre = campoNombre.value.trim();
  const categoria = campoCategoria.value;

  if (nombre === "" || categoria === "") {
    avisoFormulario.textContent = "Completa los dos campos.";
    return;
  }
  avisoFormulario.textContent = "";

  // TODO. Incorpora el taller, actualiza el listado y vuelve a él.
}

botonAnadir.addEventListener("click", mostrarFormulario);
botonCancelar.addEventListener("click", volverAlListado);
formulario.addEventListener("submit", guardarRegistro);
actualizarListado();
