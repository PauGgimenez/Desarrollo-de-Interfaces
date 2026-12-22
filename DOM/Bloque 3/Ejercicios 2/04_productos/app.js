// 04 · Inventario de productos — Integración final (versión corregida)
// Marcas: "NUEVO" = no lo tenías; "CORREGIDO" = lo tenías mal.

const cuerpoTabla = document.querySelector("#filas");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const buscador = document.querySelector("#buscar");
const estadoListado = document.querySelector("#estado-listado");
// NUEVO: el <p id="mensaje"> del HTML no estaba seleccionado.
const mensaje = document.querySelector("#mensaje");
const avisoFormulario = document.querySelector("#aviso-formulario");
const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const btnAnadir = document.querySelector("#anadir");
const btnCancelar = document.querySelector("#cancelar");
const formulario = document.querySelector("#formulario");
const tituloFormulario = document.querySelector("#titulo-formulario");
const btnGuardar = document.querySelector("#guardar");

// Datos en memoria. La propiedad categoria corresponde a la columna «Familia».
const registros = [
  { id: 1, nombre: "Caja", categoria: "Oficina" },
  { id: 3, nombre: "Cable USB", categoria: "Electrónica" },
  { id: 5, nombre: "Caja", categoria: "Embalaje" },
  { id: 7, nombre: "Cuaderno", categoria: "Oficina" },
  { id: 9, nombre: "Cable HDMI", categoria: "Electrónica" },
];
let siguienteId = 11;
let idEnEdicion = null;

// Vuelve al inventario SIN tocar el mensaje de la operación.
// (La usan guardar y cancelar, y cada una decide qué mensaje deja.)
function volverAlListado() {
  idEnEdicion = null;
  vistaFormulario.hidden = true;
  vistaListado.hidden = false;
  formulario.reset();
  avisoFormulario.textContent = "";
  actualizarListado();
}

// NUEVO: Cancelar descarta cambios y borra el mensaje de una operación anterior.
function cancelar() {
  mensaje.textContent = "";
  volverAlListado();
}

// Abre la ficha en modo alta (limpia). iniciarEdicion cambia después lo suyo.
function mostrarFormulario() {
  vistaFormulario.hidden = false;
  vistaListado.hidden = true;
  tituloFormulario.textContent = "Nuevo producto";
  btnGuardar.textContent = "Guardar";
  avisoFormulario.textContent = "";
  campoNombre.focus();
}

function mostrarListado(datos) {
  cuerpoTabla.textContent = "";
  for (const el of datos) {
    const fila = document.createElement("tr");
    const tdNombre = document.createElement("td");
    tdNombre.textContent = el.nombre;
    const tdCategoria = document.createElement("td");
    tdCategoria.textContent = el.categoria;
    const tdAcciones = document.createElement("td");

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.type = "button";
    btnEditar.addEventListener("click", () => iniciarEdicion(el.id));

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.type = "button";
    btnEliminar.addEventListener("click", () => eliminarRegistro(el.id));

    tdAcciones.append(btnEditar, btnEliminar);
    fila.append(tdNombre, tdCategoria, tdAcciones);
    cuerpoTabla.append(fila);
  }
}

function actualizarListado() {
  const texto = buscador.value.trim().toLowerCase();

  const coincidencias = registros.filter((e) =>
    e.nombre.trim().toLowerCase().includes(texto),
  );

  // CORREGIDO: tres situaciones distintas, y solo se cumple una.
  // La más específica (inventario vacío) va primero, porque si no hay
  // registros tampoco hay coincidencias. Antes, el «else» machacaba el
  // «Mostrando X de Y» justo cuando había resultados.
  if (registros.length === 0) {
    estadoListado.textContent = "No hay registros";
  } else if (coincidencias.length === 0) {
    estadoListado.textContent = "No se han encontrado registros";
  } else {
    estadoListado.textContent =
      "Mostrando " + coincidencias.length + " de " + registros.length + " registros";
  }

  mostrarListado(coincidencias);
}

function eliminarRegistro(id) {
  const posicion = registros.findIndex((i) => id === i.id);

  if (posicion === -1) {
    return;
  }

  const registro = registros[posicion];

  const pregunta =
    "¿Eliminar el registro " +
    registro.id +
    " " +
    registro.nombre +
    " de «" +
    registro.categoria +
    "»?";

  if (window.confirm(pregunta)) {
    registros.splice(posicion, 1);
    actualizarListado();
    // NUEVO: informa de la operación.
    mensaje.textContent = "Producto «" + registro.nombre + "» eliminado.";
  }
  // Si rechaza, no se toca nada (ni datos, ni filtro, ni mensaje).
}

function guardarRegistro(evento) {
  evento.preventDefault();

  const nombre = campoNombre.value.trim();
  const categoria = campoCategoria.value;

  if (nombre === "" || categoria === "") {
    avisoFormulario.textContent = "Introduce los dos campos";
    return;
  }

  // CORREGIDO: una sola confirmación, después de validar y ANTES de decidir
  // entre crear o modificar (antes solo preguntaba en el alta).
  // Si rechaza, return: se queda en la ficha con lo escrito, sin guardar
  // ni volver al listado (antes volverAlListado() se ejecutaba igualmente).
  const verbo = idEnEdicion === null ? "Guardar" : "Guardar los cambios de";
  if (!window.confirm(verbo + " el producto «" + nombre + "»?")) {
    return;
  }

  let texto;
  if (idEnEdicion === null) {
    registros.push({ id: siguienteId, nombre: nombre, categoria: categoria });
    siguienteId++;
    texto = "Producto «" + nombre + "» añadido.";
  } else {
    const editando = registros.find((i) => i.id === idEnEdicion);
    editando.nombre = nombre;
    editando.categoria = categoria;
    texto = "Producto «" + nombre + "» modificado.";
  }

  volverAlListado();
  // NUEVO: el mensaje se escribe DESPUÉS de volver, para que no lo borre nada.
  mensaje.textContent = texto;
}

function iniciarEdicion(id) {
  const editando = registros.find((i) => i.id === id);
  mostrarFormulario();
  idEnEdicion = id;
  campoNombre.value = editando.nombre;
  campoCategoria.value = editando.categoria;
  tituloFormulario.textContent = "Editar producto";
  btnGuardar.textContent = "Guardar Cambios";
}

buscador.addEventListener("input", actualizarListado);
// CORREGIDO: Cancelar usa su propia función para limpiar el mensaje.
btnCancelar.addEventListener("click", cancelar);
btnAnadir.addEventListener("click", mostrarFormulario);
formulario.addEventListener("submit", guardarRegistro);
actualizarListado();
