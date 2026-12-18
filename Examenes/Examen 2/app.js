// Completa aquí la aplicación de gestión de incidencias.

const cuerpoTabla = document.getElementById("filas");
const estadoListado = document.getElementById("estado-listado");
const buscador = document.getElementById("buscar");
const filtroPrioridad = document.getElementById("filtro-prioridad");
const vistaListado = document.getElementById("vista-listado");
const vistaFormulario = document.getElementById("vista-formulario");
const formulario = document.getElementById("formulario");
const avisoFormulario = document.getElementById("aviso-formulario");
const botonAñadir = document.getElementById("anadir");
const botonCancelar = document.getElementById("cancelar");
const tituloFormulario = document.getElementById("titulo-formulario");

const campoEquipo = document.getElementById("equipo");
const campoPrioridad = document.getElementById("prioridad");

const incidencias = [
  { id: 1, equipo: "Impresora de recepción", prioridad: "Alta" },
  { id: 2, equipo: "PC de secretaría", prioridad: "Media" },
  { id: 3, equipo: "Impresora de recepción", prioridad: "Baja" },
  { id: 4, equipo: "Escáner de archivo", prioridad: "Media" },
];
let idEnEdicion = null;
let idSiguiente = 5;
function mostrarListado(datos) {
  cuerpoTabla.textContent = "";

  for (const i of datos) {
    const fila = document.createElement("tr");
    const celdaId = document.createElement("td");
    const celdaEquipo = document.createElement("td");
    const celdaPrioridad = document.createElement("td");
    const celdaAcciones = document.createElement("td");
    const botonBorrar = document.createElement("button");
    botonBorrar.textContent = "Eliminar";
    botonBorrar.type = "button";
    botonBorrar.addEventListener("click", () => eliminarRegistro(i.id));
    const botonEditar = document.createElement("button");
    botonEditar.textContent = "Editar";
    botonEditar.type = "button";
    botonEditar.addEventListener("click", () => iniciarEdicion(i.id));

    celdaId.textContent = i.id;
    celdaEquipo.textContent = i.equipo;
    celdaPrioridad.textContent = i.prioridad;
    celdaAcciones.append(botonBorrar, botonEditar);

    fila.append(celdaId, celdaEquipo, celdaPrioridad, celdaAcciones);
    cuerpoTabla.append(fila);
  }
}
function verFormulario() {
  vistaFormulario.hidden = false;
  vistaListado.hidden = true;
  tituloFormulario.textContent = "Nueva incidencia";
}
function verListado() {
  vistaFormulario.hidden = true;
  vistaListado.hidden = false;
  mostrarListado(incidencias);
}

function actualizarListado() {
  const busqueda = buscador.value.trim().toLowerCase();

  const coincidencias = incidencias.filter(
    (e) =>
      e.equipo.trim().toLowerCase().includes(busqueda) &&
      (e.prioridad === filtroPrioridad.value || filtroPrioridad.value === "Todas"),
  );

  if (coincidencias === 0) {
    estadoListado.textContent = "No hay coincidencias";
  }

  mostrarListado(coincidencias);
}

function eliminarRegistro(id) {
  const posicion = incidencias.findIndex((i) => i.id === id);
  if (posicion === -1) {
    return;
  }

  if (window.confirm("¿Eliminar el equipo seleccionado?")) {
    incidencias.splice(posicion, 1);
    mostrarListado(incidencias);
  }
}

function iniciarEdicion(id) {
  const incidencia = incidencias.find((i) => i.id === id);
  idEnEdicion = id;
  campoEquipo.value = incidencia.equipo;
  campoPrioridad.value = incidencia.prioridad;
  verFormulario();
  tituloFormulario.textContent = "Editar incidencia";
}
function guardarRegistro(evento) {
  evento.preventDefault();
  const equipo = campoEquipo.value;
  const prioridad = campoPrioridad.value;
  if (equipo === "" || prioridad === "") {
    avisoFormulario.textContent = "Introduce los dos campos";
    return;
  }
  avisoFormulario.textContent = "";

  if (idEnEdicion === null) {
    const incidenciaNueva = {
      id: idSiguiente,
      equipo: equipo,
      prioridad: prioridad,
    };
    incidencias.push(incidenciaNueva);
    idSiguiente++;
  } else {
    const inci = incidencias.find((i) => i.id === idEnEdicion);
    inci.equipo = equipo;
    inci.prioridad = prioridad;
  }

  formulario.reset();
  verListado();
  mostrarListado(incidencias);
}

botonAñadir.addEventListener("click", verFormulario);
botonCancelar.addEventListener("click", verListado);
buscador.addEventListener("input", actualizarListado);
formulario.addEventListener("submit", guardarRegistro);

filtroPrioridad.addEventListener("input", actualizarListado);
mostrarListado(incidencias);
