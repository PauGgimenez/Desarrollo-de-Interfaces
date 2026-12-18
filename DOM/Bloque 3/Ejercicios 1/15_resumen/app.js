// 15 · Catálogo de plantas — Aprendizaje
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const buscador = document.querySelector("#buscar");
const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Ubicación».
const registros = [
  { id: 1, nombre: "Rosal", categoria: "Interior" },
  { id: 3, nombre: "Helecho", categoria: "Exterior" },
  { id: 5, nombre: "Romero", categoria: "Terraza" },
  { id: 7, nombre: "Rosa de China", categoria: "Interior" },
  { id: 9, nombre: "Cactus", categoria: "Exterior" }
];

function mostrarRegistros(datos) {
  cuerpoTabla.textContent = "";

  for (const registro of datos) {
    const fila = document.createElement("tr");
    const celdaNombre = document.createElement("td");
    const celdaCategoria = document.createElement("td");
    celdaNombre.textContent = registro.nombre;
    celdaCategoria.textContent = registro.categoria;
    fila.append(celdaNombre, celdaCategoria);
    cuerpoTabla.append(fila);
  }
}

function actualizarListado() {
  const texto = buscador.value.trim().toLowerCase();
  const visibles = registros.filter(registro =>
    registro.nombre.toLowerCase().includes(texto)
  );
  mostrarRegistros(visibles);

  // TODO. Compara registros.length y visibles.length.
  const resultados = registros.length - visibles.length

  estadoListado.textContent = "Mostrando " + resultados + " resultados de " + registros.length + " registros"

  if (visibles.length === 0) {
    estadoListado.textContent = "No hay coincidencias"
    
  }
  // Comprueba primero si el catálogo está vacío y después si hay coincidencias.
  // Escribe el mensaje o el recuento en estadoListado.
}

buscador.addEventListener("input", actualizarListado);
actualizarListado();
