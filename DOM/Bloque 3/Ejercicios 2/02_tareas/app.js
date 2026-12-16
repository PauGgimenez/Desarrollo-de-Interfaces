// 02 · Tareas del equipo — Guía con pistas
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const botonAnadir = document.querySelector("#anadir");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");
const avisoFormulario = document.querySelector("#aviso-formulario");
const buscador = document.querySelector("#buscar");
const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Prioridad».
const registros = [
  { id: 1, nombre: "Revisar planos", categoria: "Alta" },
  { id: 3, nombre: "Comprar papel", categoria: "Media" },
  { id: 5, nombre: "Revisar planos", categoria: "Baja" },
  { id: 7, nombre: "Preparar informe", categoria: "Alta" }
];
let siguienteId = 9;

// TODO. Organiza tu solución en funciones y conecta sus eventos.
// Pista 1. Una función puede aplicar el filtro y otra crear las filas.
// Pista 2. Al eliminar usa el id para localizar la tarea en registros.
// La posición en los resultados puede ser distinta de la posición original.
// Pista 3. Tras cada alta o baja, vuelve a leer la búsqueda.
