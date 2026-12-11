// Práctica guiada. Resuelve un paso cada vez y prueba en el navegador.

// 1. SELECCIONAR ELEMENTOS
// Lee los id de index.html. Busca el programa completo, el menú, los dos
// paneles, los botones y la despedida. Localiza también el formulario,
// sus dos campos, el párrafo de aviso y el elemento que muestra el total.
// Recuerda que querySelector recibe "#" seguido del id.

/* ----------------- PROGRAMA COMPLETO Y DESPEDIDA----------------- */
const programa = document.getElementById("programa");
const despedida = document.getElementById("despedida");

/* ----------------- PANELES ------------------ */
const pMenu = document.getElementById("menu");
const pInscripcion = document.getElementById("panel-inscripcion");
const pConsulta = document.getElementById("panel-consulta");
const formulario = document.getElementById("formulario");

/* ----------------- BOTONES ----------------- */
const bInscripcion = document.getElementById("abrir-inscripcion");
const bConsultar = document.getElementById("abrir-consulta");
const bCerrarPrograma = document.getElementById("cerrar-programa");
const bVolverInscripcion = document.getElementById("volver-inscripcion");
const bVolverConsulta = document.getElementById("volver-consulta");

const aviso = document.getElementById("aviso");
const campoNombre = document.querySelector("#nombre");
const campoTurno = document.querySelector("#turno");

const total = document.getElementById("total");

// 2. ABRIR SECCIONES Y VOLVER
// Escribe una función para abrir Inscribir, otra para abrir Consultar
// y otra para volver al menú. En cada caso, decide qué debe verse y
// qué debe quedar oculto. hidden = true oculta y hidden = false muestra.
// Los dos botones «Volver al menú» pueden conectarse a la misma función.
// Conecta estas funciones con addEventListener y el evento click.
// Prueba ambos recorridos antes de seguir.

function abrirInscribir() {
  pMenu.hidden = true;
  pInscripcion.hidden = false;
}

bInscripcion.addEventListener("click", () => abrirInscribir());


bConsultar.addEventListener("click", () => abrirConsultar());

function volverMenu() {
  pMenu.hidden = false;
  pConsulta.hidden = true;
  pInscripcion.hidden = true;
}


// 3. PREPARAR LOS DATOS
// Declara un array vacío llamado inscripciones y una variable para el
// siguiente id, que empieza en 1. Pon ambas fuera de la función de envío.
// Así se conservan los datos entre inscripciones y al volver al menú.
const inscripciones = [];

let id = 1;

function guardarInscripcion(evento) {
  evento.preventDefault();

  const nombre = campoNombre.value.trim();
  const turno = campoTurno.value;

  if (nombre === "") {
    aviso.textContent = "Escribe el nombre.";
    return;
  }

  if (turno === "") {
    aviso.textContent = "Elige un turno.";
    return;
  }

  const inscripcion = {
    id: id,
    nombre: nombre,
    turno: turno,
  };
  inscripciones.push(inscripcion);
  id = id + 1;

  // reset() deja los campos listos para otra alta y conserva el array.
  aviso.textContent = "Inscripción guardada para " + nombre + ".";
  formulario.reset();
}

function abrirConsultar() {
  pMenu.hidden = true;
  pConsulta.hidden = false;
  pInscripcion.hidden = true;
  total.textContent = inscripciones.length;
  console.table(inscripciones);
}

formulario.addEventListener("submit", guardarInscripcion);
bVolverInscripcion.addEventListener("click", () => volverMenu());
bVolverConsulta.addEventListener("click", () => volverMenu());

function cerrarPrograma() {
  programa.hidden = true;
  despedida.hidden = false;
}

bCerrarPrograma.addEventListener("click", () => cerrarPrograma());
