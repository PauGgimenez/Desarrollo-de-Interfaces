// 08 · Directorio de extensiones — Aprendizaje
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const cuerpoTabla = document.querySelector("#filas");

// Datos en memoria. La propiedad categoria corresponde a la columna «Extensión».
const registros = [
  { id: 1, nombre: "Irene Gil", categoria: "213" },
  { id: 3, nombre: "Pablo Ruiz", categoria: "405" },
  { id: 5, nombre: "Irene Gil", categoria: "318" }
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
    // TODO 1. Crea un button de tipo button con el texto «Ver extensión».
    const verExtension = document.createElement("button")
    verExtension.type = "button"
    verExtension.textContent = "Ver extensión"
    // TODO 2. Al hacer click, usa window.alert con registro.nombre, registro.categoria y  (la extensión). Registra un callback por fila.
    verExtension.addEventListener("click", () => {
        window.alert(registro.nombre + ": " + registro.categoria)
    })
   
    // TODO 3. Añade el botón a celdaAcciones.
    celdaAcciones.append(verExtension)

    fila.append(celdaNombre, celdaCategoria, celdaAcciones);
    cuerpoTabla.append(fila);
  }
}

mostrarRegistros(registros);
