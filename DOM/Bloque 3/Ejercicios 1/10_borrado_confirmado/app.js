// 10 · Envíos pendientes — Cierre de grupo
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Servicio».
const registros = [
  { id: 1, nombre: "Lugo", categoria: "Urgente" },
  { id: 3, nombre: "Oviedo", categoria: "Normal" },
  { id: 5, nombre: "Lugo", categoria: "Recogida" }
];

function mostrarRegistros(datos) {
  cuerpoTabla.textContent = "";

  for (const registro of datos) {
    const fila = document.createElement("tr");
    const celdaNombre = document.createElement("td");
    const celdaCategoria = document.createElement("td");
    celdaNombre.textContent = registro.nombre;
    celdaCategoria.textContent = registro.categoria;

    const celdaAcciones = document.createElement("td");
    // TODO. Incluye la acción de eliminar para este envío.

    fila.append(celdaNombre, celdaCategoria, celdaAcciones);
    cuerpoTabla.append(fila);
  }
}

function eliminarRegistro(id) {
  // TODO. Identifica el envío y confirma la operación antes de cambiar los datos.
}

function actualizarListado() {
  mostrarRegistros(registros);
  // TODO. Informa del total y avisa cuando no queden envíos.
}

actualizarListado();
