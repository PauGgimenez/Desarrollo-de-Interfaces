/* Al enviar, lee el nombre y el turno. Si el nombre está vacío o solo
tiene espacios, muestra «Escribe tu nombre». Si no se ha elegido turno,
muestra «Elige un turno». En ambos casos conserva lo que ya se había
rellenado. Si los dos datos son válidos, muestra una confirmación con
el nombre y el turno y devuelve los campos a su estado inicial. */

// Escribe aquí tu solución. Consulta el enunciado del examen.
const formulario = document.getElementById("formulario");
const campoNombre = document.getElementById("nombre");
const campoTurno = document.getElementById("turno");
const aviso = document.getElementById("mensaje");

const solicitudes = [];
let id = 1;
function registrarRespuesta(evento) {
  evento.preventDefault();
  const nombre = campoNombre.value.trim().toLowerCase();
  const turno = campoTurno.value;
  if (nombre === "") {
    aviso.textContent = "Introduce algun nombre";
    return;
  }

  if (turno === "") {
    aviso.textContent = "Introduce algun turno";
    return;
  }

  const solicitud = {
    id: id,
    nombre: nombre,
    turno: turno,
  };
  solicitudes.push(solicitud);
  id++
  aviso.textContent = "Guardando solicitud con nombre: " + nombre + " y turno: " + turno
  formulario.reset();
}

formulario.addEventListener("submit", (evento) => registrarRespuesta(evento));
