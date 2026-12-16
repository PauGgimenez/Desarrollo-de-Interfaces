// 06 · Panel de salidas — Aprendizaje
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");
const botonActualizar = document.querySelector("#actualizar");
const botonVaciar = document.querySelector("#vaciar");

// Datos en memoria. La propiedad categoria corresponde a la columna «Andén».
const registros = [
  { id: 1, nombre: "Valencia", anden: "3" },
  { id: 3, nombre: "Cuenca", anden: "5" },
  { id: 5, nombre: "Toledo", anden: "2" }
];


function mostrarRegistros(datos) {
  // TODO 1. Vacía el contenido de cuerpoTabla antes del bucle.
  cuerpoTabla.textContent = ""


  // TODO 2. Usa datos.length para decidir si estadoListado debe
  // mostrar el aviso o quedarse sin texto.
  if (datos.length == 0) {
    estadoListado.textContent = "No hay salidas previstas"
    
  } else {
     estadoListado.textContent = ""
  }
  
  for (const registro of datos) {
    const fila = document.createElement("tr");
    const celdaNombre = document.createElement("td");
    const celdaCategoria = document.createElement("td");
    celdaNombre.textContent = registro.nombre;
    celdaCategoria.textContent = registro.anden;
    fila.append(celdaNombre, celdaCategoria);
    cuerpoTabla.append(fila);
  }
}

// Los botones simulan dos respuestas diferentes sin cambiar el array original.
botonActualizar.addEventListener("click", () => mostrarRegistros(registros));
botonVaciar.addEventListener("click", () => mostrarRegistros([]));
mostrarRegistros(registros);
