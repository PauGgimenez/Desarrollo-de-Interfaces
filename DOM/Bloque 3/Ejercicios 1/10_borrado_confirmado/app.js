// 10 · Envíos pendientes — Cierre de grupo
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Servicio».
const registros = [
  { id: 1, nombre: "Lugo", categoria: "Urgente" },
  { id: 3, nombre: "Oviedo", categoria: "Normal" },
  { id: 5, nombre: "Lugo", categoria: "Recogida" },
];

function mostrarRegistros(datos) {
  cuerpoTabla.textContent = "";

  for (const registro of datos) {
    const fila = document.createElement("tr");
    const celdaNombre = document.createElement("td");
    const celdaCategoria = document.createElement("td");
    const celdaAcciones = document.createElement("td");
    celdaNombre.textContent = registro.nombre;
    celdaCategoria.textContent = registro.categoria;

    // TODO. Incluye la acción de eliminar para este envío.
    const eliminar = document.createElement("button");
    eliminar.textContent = "Eliminar";
    eliminar.type = "button";
    celdaAcciones.append(eliminar);
    eliminar.addEventListener("click", () => eliminarRegistro(registro.id));

    fila.append(celdaNombre, celdaCategoria, celdaAcciones);
    cuerpoTabla.append(fila);
  }
}

function eliminarRegistro(id) {
  // TODO. Identifica el envío y confirma la operación antes de cambiar los datos.
  const posicion = registros.findIndex((registro) => registro.id === id);
  if (posicion === -1) {
    return;
  }
  const elemento =
    registros[posicion].nombre + " (" + registros[posicion].categoria + ") ?";
  const confirmacion = window.confirm("¿Eliminar el envío a " + elemento);

  if (confirmacion) {
    registros.splice(posicion, 1);
    actualizarListado();
  }
}

function actualizarListado() {
  mostrarRegistros(registros);
  // TODO. Informa del total y avisa cuando no queden envíos.
  if (registros.length === 0) {
    estadoListado.textContent = "No quedan envíos pendientes";
  } else {
    estadoListado.textContent = "Hay " + registros.length + " envíos";
  }
}

actualizarListado();
