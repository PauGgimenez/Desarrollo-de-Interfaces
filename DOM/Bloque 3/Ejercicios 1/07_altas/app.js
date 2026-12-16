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
  { id: 3, nombre: "Fotografía", categoria: "Aula 2" },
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

function actualizarListado(data) {
  cuerpoTabla.textContent = "";
  for (const registro of data) {
    const fila = document.createElement("tr");
    const tdNombre = document.createElement("td");
    const tdCategoria = document.createElement("td");

    tdNombre.textContent = registro.nombre;
    tdCategoria.textContent = registro.categoria;

    fila.append(tdNombre, tdCategoria);
    cuerpoTabla.append(fila);
  }
  if (registros.length == 0) {
    estadoListado.textContent = "No hay datos";
  } else {
    estadoListado.textContent = "";
  }
}

function guardarRegistro(evento) {
  evento.preventDefault();
  console.log(registros);

  const nombre = campoNombre.value.trim();
  const categoria = campoCategoria.value;

  if (nombre === "" || categoria === "") {
    avisoFormulario.textContent = "Completa los dos campos.";
    return;
  }
  avisoFormulario.textContent = "";

  // TODO. Incorpora el taller, actualiza el listado y vuelve a él.
  const registro = {
    id: siguienteId,
    nombre: nombre,
    categoria: categoria,
  };
  registros.push(registro);
  siguienteId++;
  formulario.reset();
  actualizarListado(registros);
  vistaFormulario.hidden = true;
  vistaListado.hidden = false;
}

botonAnadir.addEventListener("click", mostrarFormulario);
botonCancelar.addEventListener("click", volverAlListado);
formulario.addEventListener("submit", guardarRegistro);
actualizarListado(registros);
