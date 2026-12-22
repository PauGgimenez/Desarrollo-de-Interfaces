// Gestión de incidencias informáticas (versión corregida)
// Marcas: "FALTABA" = no lo tenías; "CORREGIDO" = lo tenías mal.

const cuerpoTabla = document.getElementById("filas");
const estadoListado = document.getElementById("estado-listado");
// FALTABA: el <p id="contador"> existe en el HTML pero no lo seleccionabas.
const contador = document.getElementById("contador");
const buscador = document.getElementById("buscar");
const filtroPrioridad = document.getElementById("filtro-prioridad");
const vistaListado = document.getElementById("vista-listado");
const vistaFormulario = document.getElementById("vista-formulario");
const formulario = document.getElementById("formulario");
const avisoFormulario = document.getElementById("aviso-formulario");
// CORREGIDO: nombre sin «ñ». Es válido en JS, pero es mejor evitarlo en identificadores.
const botonAnadir = document.getElementById("anadir");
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
let idSiguiente = 5; // Nunca baja: así un ID borrado no se vuelve a asignar.

// ---------------------------------------------------------------
// 1. DIBUJAR FILAS (solo dibuja lo que recibe; no decide qué mostrar)
// ---------------------------------------------------------------
function mostrarListado(datos) {
  cuerpoTabla.textContent = ""; // Vacía las filas y conserva la cabecera.

  for (const i of datos) {
    const fila = document.createElement("tr");
    const celdaId = document.createElement("td");
    const celdaEquipo = document.createElement("td");
    const celdaPrioridad = document.createElement("td");
    const celdaAcciones = document.createElement("td");

    const botonEditar = document.createElement("button");
    botonEditar.textContent = "Editar";
    botonEditar.type = "button";
    botonEditar.addEventListener("click", () => iniciarEdicion(i.id));

    const botonBorrar = document.createElement("button");
    botonBorrar.textContent = "Eliminar";
    botonBorrar.type = "button";
    botonBorrar.addEventListener("click", () => eliminarRegistro(i.id));

    celdaId.textContent = i.id;
    celdaEquipo.textContent = i.equipo;
    celdaPrioridad.textContent = i.prioridad;
    celdaAcciones.append(botonEditar, botonBorrar);

    fila.append(celdaId, celdaEquipo, celdaPrioridad, celdaAcciones);
    cuerpoTabla.append(fila);
  }
}

// ---------------------------------------------------------------
// 2. FILTRAR, CONTAR Y AVISAR
// CORREGIDO (apartados 2 y 6): esta es ahora LA ÚNICA función que
// refresca la tabla. Antes, guardar, cancelar y eliminar llamaban a
// mostrarListado(incidencias) directamente y se saltaban los filtros.
// ---------------------------------------------------------------
function actualizarListado() {
  const busqueda = buscador.value.trim().toLowerCase();
  const prioridad = filtroPrioridad.value;

  const coincidencias = incidencias.filter(
    (i) =>
      i.equipo.toLowerCase().includes(busqueda) &&
      (prioridad === "Todas" || i.prioridad === prioridad),
  );

  mostrarListado(coincidencias);

  // FALTABA: contador «Mostrando X de Y» con length.
  contador.textContent =
    "Mostrando " + coincidencias.length + " de " + incidencias.length;

  // CORREGIDO: antes era `coincidencias === 0` (un array nunca es igual a 0).
  // Hay que mirar su longitud. Además, el mensaje se borra cuando ya no aplica
  // y falta el caso del array vacío.
  if (incidencias.length === 0) {
    estadoListado.textContent = "No hay incidencias registradas";
  } else if (coincidencias.length === 0) {
    estadoListado.textContent = "No hay coincidencias";
  } else {
    estadoListado.textContent = "";
  }
}

// ---------------------------------------------------------------
// 3. CAMBIAR DE VISTA
// ---------------------------------------------------------------
function iniciarAlta() {
  // CORREGIDO: la ficha nueva debe salir vacía y sin edición activa.
  // Antes, tras editar o cancelar, salía rellena y al guardar machacaba
  // la incidencia anterior en vez de crear una nueva.
  formulario.reset();
  idEnEdicion = null;
  avisoFormulario.textContent = "";
  tituloFormulario.textContent = "Nueva incidencia";
  vistaListado.hidden = true;
  vistaFormulario.hidden = false;
  campoEquipo.focus();
}

function volverAlListado() {
  // CORREGIDO: al salir se limpia todo (también idEnEdicion, que antes
  // nunca volvía a null) y se redibuja CON los filtros actuales.
  formulario.reset();
  idEnEdicion = null;
  avisoFormulario.textContent = "";
  vistaFormulario.hidden = true;
  vistaListado.hidden = false;
  actualizarListado();
}

// ---------------------------------------------------------------
// 5. ELIMINAR
// ---------------------------------------------------------------
function eliminarRegistro(id) {
  const posicion = incidencias.findIndex((i) => i.id === id);
  if (posicion === -1) {
    return;
  }

  const incidencia = incidencias[posicion];
  // CORREGIDO: el enunciado pide indicar el nombre del equipo y el ID.
  const mensaje =
    "¿Eliminar la incidencia " + incidencia.id + " de «" + incidencia.equipo + "»?";

  if (window.confirm(mensaje)) {
    incidencias.splice(posicion, 1);
    // CORREGIDO: se redibuja con los filtros activos (antes ignoraba el filtro).
    actualizarListado();
  }
  // Si se cancela no se toca nada, y el listado y los filtros se quedan como están.
}

// ---------------------------------------------------------------
// 4. EDITAR Y GUARDAR
// ---------------------------------------------------------------
function iniciarEdicion(id) {
  const incidencia = incidencias.find((i) => i.id === id);
  idEnEdicion = id;
  avisoFormulario.textContent = "";
  campoEquipo.value = incidencia.equipo;
  campoPrioridad.value = incidencia.prioridad;
  tituloFormulario.textContent = "Editar incidencia";
  vistaListado.hidden = true;
  vistaFormulario.hidden = false;
  campoEquipo.focus();
}

function guardarRegistro(evento) {
  evento.preventDefault();
  // CORREGIDO: trim() para que un nombre de solo espacios no sea válido.
  const equipo = campoEquipo.value.trim();
  const prioridad = campoPrioridad.value;

  if (equipo === "" || prioridad === "") {
    avisoFormulario.textContent = "Introduce el nombre del equipo y la prioridad.";
    return; // Se queda el formulario abierto con lo escrito.
  }
  avisoFormulario.textContent = "";

  if (idEnEdicion === null) {
    incidencias.push({ id: idSiguiente, equipo: equipo, prioridad: prioridad });
    idSiguiente++;
  } else {
    const incidencia = incidencias.find((i) => i.id === idEnEdicion);
    incidencia.equipo = equipo;
    incidencia.prioridad = prioridad;
  }

  // CORREGIDO: antes se llamaba a reset(), verListado() y mostrarListado()
  // (tres pasos, y sin resetear idEnEdicion). volverAlListado() hace todo:
  // limpia, resetea idEnEdicion, cambia de vista y redibuja con filtros.
  volverAlListado();
}

// ---------------------------------------------------------------
// EVENTOS
// ---------------------------------------------------------------
botonAnadir.addEventListener("click", iniciarAlta);
// CORREGIDO: Cancelar usa volverAlListado (descarta lo escrito y respeta filtros).
botonCancelar.addEventListener("click", volverAlListado);
formulario.addEventListener("submit", guardarRegistro);
buscador.addEventListener("input", actualizarListado);
// CORREGIDO: «al cambiar de opción» es el evento change (input también
// funciona en un select, pero change es el que pide el enunciado).
filtroPrioridad.addEventListener("change", actualizarListado);

// CORREGIDO: la carga inicial también pasa por actualizarListado,
// para que aparezca el contador «Mostrando 4 de 4».
actualizarListado();
