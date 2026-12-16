// 09 · Cola de impresión — Aprendizaje
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Impresora».
const registros = [
  { id: 1, nombre: "Informe.pdf", categoria: "Láser" },
  { id: 3, nombre: "Cartel.pdf", categoria: "Color" },
  { id: 5, nombre: "Informe.pdf", categoria: "Plóter" },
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
    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.textContent = "Eliminar";
    eliminar.addEventListener("click", () => eliminarRegistro(registro.id));
    celdaAcciones.append(eliminar);
    fila.append(celdaNombre, celdaCategoria, celdaAcciones);
    cuerpoTabla.append(fila);
  }
}

function actualizarListado() {
  mostrarRegistros(registros);
  // TODO. Muestra en estadoListado cuántos trabajos quedan.
  estadoListado.textContent = "Quedan " + registros.length + " trabajos";
}

function eliminarRegistro(id) {
  // TODO 1. Localiza la posición con findIndex comparando el id
  // Si recibes -1, sal de la función. El id no es la posición.
  // TODO 2. Quita un elemento con splice y llama a actualizarListado.
  const posicion = registros.findIndex((registro) => registro.id === id);
  if (posicion === -1) {
    return;
  }
  registros.splice(posicion, 1);

  actualizarListado();
}

actualizarListado();
