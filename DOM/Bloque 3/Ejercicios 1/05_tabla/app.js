// 05 · Catálogo de discos — Aprendizaje
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const cuerpoTabla = document.querySelector("#filas");

// Datos en memoria. La propiedad categoria corresponde a la columna «Sección».
const registros = [
  { id: 1, nombre: "Kind of Blue", categoria: "Jazz" },
  { id: 3, nombre: "Abbey Road", categoria: "Rock" },
  { id: 5, nombre: "Thriller", categoria: "Pop" },
  { id: 8, nombre: "Joder ostia", categoria: "Masculino" }
];

function mostrarRegistros(datos) {
  for (const registro of datos) {
    const fila = document.createElement("tr");
    const tdNombre = document.createElement("td");
    const tdCategoria = document.createElement("td");

    tdNombre.textContent = registro.nombre;
    tdCategoria.textContent = registro.categoria;

    fila.append(tdNombre, tdCategoria);
    cuerpoTabla.append(fila);
  }
}

mostrarRegistros(registros);
