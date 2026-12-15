// 02 · Turnos de atención — Aprendizaje
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const avisoFormulario = document.querySelector("#aviso-formulario");

// Cada registro tendrá id, nombre y categoria. Guarda en categoria el valor de «Servicio».
const registros = [];
let siguienteId = 1;

function guardarRegistro(evento) {
  // TODO. Evita la recarga con preventDefault() antes de leer los datos.
  evento.preventDefault();
  const nombre = campoNombre.value.trim();
  const categoria = campoCategoria.value;

  // TODO 1. Lee .value de ambos campos. Usa trim() en el nombre.
  if (nombre === "") {
    avisoFormulario.textContent = "Introduce el nombre";
    return;
  }

  // TODO 2. Si falta un dato, escribe en avisoFormulario y sal con return.
  if (categoria === "") {
    avisoFormulario.textContent = "Introduce una categoria";
    return;
  }
  // TODO 3. Añade con push un objeto con id, nombre y categoria.
  const turno = {
    id: siguienteId,
    nombre: nombre,
    categoria: categoria,
  };
  registros.push(turno);
  // Usa siguienteId y auméntalo solo cuando se guarde el turno.
  siguienteId++;
  // TODO 4. Limpia el aviso y el formulario. Comprueba con console.table(registros).
  avisoFormulario.textContent = "Guardando registro: Nombre -> " + nombre + ", categoria -> " + categoria;
  formulario.reset();
  console.log(registros);
}

formulario.addEventListener("submit", (evento) => guardarRegistro(evento));
