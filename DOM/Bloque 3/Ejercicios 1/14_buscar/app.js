// 14 · Buscador de rutas — Aprendizaje
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const buscador = document.querySelector("#buscar");
const cuerpoTabla = document.querySelector("#filas");

// Datos en memoria. La propiedad categoria corresponde a la columna «Zona».
const registros = [
  { id: 1, nombre: "Senda del río", categoria: "Norte" },
  { id: 3, nombre: "Camino del faro", categoria: "Sur" },
  { id: 5, nombre: "Paseo del puerto", categoria: "Este" },
  { id: 7, nombre: "Faro viejo", categoria: "Norte" }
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
  // TODO. Lee buscador.value, usa trim() y toLowerCase().
  const busqueda = buscador.value.trim().toLowerCase()
  // Aplica filter al array y comprueba con includes si cada nombre
  // en minúsculas contiene el texto. Dibuja solo las coincidencias.
  const coincidencias = registros.filter(e => e.nombre.toLowerCase().includes(busqueda));
  mostrarRegistros(coincidencias)
}

// TODO. Conecta el evento input del buscador a actualizarListado.
buscador.addEventListener("input", actualizarListado())

// Esta primera llamada deja las cuatro rutas visibles al empezar.
mostrarRegistros(registros);
