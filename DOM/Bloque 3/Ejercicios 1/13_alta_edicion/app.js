// 13 · Programación de cursos — Cierre de grupo
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const botonAnadir = document.querySelector("#anadir");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");
const avisoFormulario = document.querySelector("#aviso-formulario");
const tituloFormulario = document.querySelector("#titulo-formulario");
const botonGuardar = document.querySelector("#guardar");
const cuerpoTabla = document.querySelector("#filas");

// Datos en memoria. La propiedad categoria corresponde a la columna «Nivel».
const registros = [
  { id: 1, nombre: "Ilustración", categoria: "Inicial" },
  { id: 3, nombre: "Inglés", categoria: "Medio" },
  { id: 5, nombre: "Diseño web", categoria: "Avanzado" },
];
let siguienteId = 7;
let idEnEdicion = null; // Sin una edición activa.

function mostrarRegistros(datos) {
  cuerpoTabla.textContent = "";

  for (const registro of datos) {
    const fila = document.createElement("tr");
    const celdaNombre = document.createElement("td");
    const celdaCategoria = document.createElement("td");
    celdaNombre.textContent = registro.nombre;
    celdaCategoria.textContent = registro.categoria;

    const celdaAcciones = document.createElement("td");
    const editar = document.createElement("button");
    editar.type = "button";
    editar.textContent = "Editar";
    editar.addEventListener("click", () => iniciarEdicion(registro.id));
    celdaAcciones.append(editar);
    fila.append(celdaNombre, celdaCategoria, celdaAcciones);
    cuerpoTabla.append(fila);
  }
}

function mostrarFormulario() {
  vistaListado.hidden = true;
  vistaFormulario.hidden = false;
  campoNombre.focus();
}

function volverAlListado() {
  formulario.reset();
  idEnEdicion = null;
  avisoFormulario.textContent = "";
  vistaFormulario.hidden = true;
  vistaListado.hidden = false;
}

function iniciarAlta() {
  // TODO. Prepara la ficha para un curso nuevo. Adapta el título y el botón.
  mostrarFormulario();
  tituloFormulario.textContent = "Nuevo registro";
  botonGuardar.textContent = "Guardar";
}

function iniciarEdicion(id) {
  // TODO. Abre esa misma ficha con los datos del curso y recuerda su id.
  mostrarFormulario();
  tituloFormulario.textContent = "Editar registro";
  botonGuardar.textContent = "Confirmar edición";

  const curso = registros.find((curso) => curso.id === id);
  campoNombre.value = curso.nombre;
  campoCategoria.value = curso.categoria;
  idEnEdicion = curso.id;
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

  // TODO. Decide si corresponde crear o modificar. Refleja el cambio en la tabla.
  if (idEnEdicion === null) {
    const curso = {
      id: siguienteId,
      nombre: nombre,
      categoria: categoria,
    };
    registros.push(curso);
    siguienteId++;
  } else {
    const curso = registros.find((curso) => curso.id === idEnEdicion);
    curso.nombre = nombre;
    curso.categoria = categoria;
  }

  formulario.reset();
  volverAlListado();
  mostrarRegistros(registros);
}

// Al cancelar, volverAlListado ya limpia la ficha y el id en edición.
botonAnadir.addEventListener("click", iniciarAlta);
botonCancelar.addEventListener("click", volverAlListado);
formulario.addEventListener("submit", guardarRegistro);
mostrarRegistros(registros);
