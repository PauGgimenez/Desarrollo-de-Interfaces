// Escribe aquí tu solución. Consulta el enunciado del examen.
/* -------------- SECCIONES --------------*/
const sMenu = document.getElementById("menu");
const sRegistro = document.getElementById("registro");
const sConsulta = document.getElementById("consulta");
const programa = document.getElementById("programa");

/* -------------- FORMULARIO --------------*/
const formulario = document.getElementById("formulario");
const campoEquipo = document.getElementById("equipo")
const campoTipo = document.getElementById("tipo")

/* -------------- BOTONES --------------*/
const bRegistro = document.getElementById("abrir-registro");
const bConsulta = document.getElementById("abrir-consulta");
const bCerrar = document.getElementById("cerrar-turno");
const bVolverRegistro = document.getElementById("volver-registro");
const bVolverConsulta = document.getElementById("volver-consulta");

/* -------------- MENSAJES --------------*/
const mensaje = document.getElementById("mensaje");
const despedida = document.getElementById("despedida");
const horasDisponibles = document.getElementById("horas-disponibles");
const total = document.getElementById("total");

// NAVEGACION

function abrirRegistro() {
  sRegistro.hidden = false;
  sConsulta.hidden = true;
  sMenu.hidden = true;
  
}

function abrirConsulta() {
  sRegistro.hidden = true;
  sConsulta.hidden = false;
  sMenu.hidden = true;
  horasDisponibles.textContent = horasD
  total.textContent = trabajos.length
  console.table(trabajos)
  
}

function volverMenu() {
  sRegistro.hidden = true;
  sConsulta.hidden = true;
  sMenu.hidden = false;
}
const trabajos = []
let id = 1
let horasD = 5;
const revisionRemota = 1;
const intervencionPresencial = 2;



function registrarTrabajo(evento) {
  evento.preventDefault();

  const equipo = campoEquipo.value.trim().toLowerCase()
  const tipo = campoTipo.value
  const tipoLimpio = campoTipo.value.trim().toLowerCase()
  let horasElegidas = 0
  console.log(tipoLimpio)
  if (tipoLimpio === "revision remota") {
     horasElegidas = revisionRemota
  } else {
    horasElegidas = intervencionPresencial

  }
  

  if (equipo === "") {
    mensaje.textContent = "Introduce tu equipo"
    return;
  }

   if (tipo === "") {
    mensaje.textContent = "Introduce el tipo de trabajo"
    return;
  }

  if (horasElegidas > horasD) {
    mensaje.textContent = "No tienes horas suficientes"
    return;
    
  } 
    
  

  const trabajo = {
    id: id,
    equipo: equipo,
    tipo: tipo,
    horas: horasElegidas

  }
  trabajos.push(trabajo)
  id++
  mensaje.textContent = "Registrando trabajo... Equipo: " + equipo + ", tipo: " + tipo + ", horas: " + horasElegidas
  horasD = horasD - horasElegidas

  formulario.reset()
}

function cerrarPrograma() {
  programa.hidden = true;
  despedida.hidden = false;
}

/* -------------- FUNCIONALIDAD BOTONES --------------*/

bRegistro.addEventListener("click", () => abrirRegistro());
bConsulta.addEventListener("click", () => abrirConsulta());
bCerrar.addEventListener("click", () => cerrarPrograma());
bVolverRegistro.addEventListener("click", () => volverMenu());
bVolverConsulta.addEventListener("click", () => volverMenu());
formulario.addEventListener("submit", (evento) => registrarTrabajo(evento));
