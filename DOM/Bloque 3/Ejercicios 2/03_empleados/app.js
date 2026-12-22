// 03 · Directorio de empleados — Guía por objetivos
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.
const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");
const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const btnAñadir = document.querySelector("#anadir");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const btnCancelar = document.querySelector("#cancelar");
const tituloFormulario = document.querySelector("#titulo-formulario");
const btnGuardar = document.querySelector("#guardar");

// Datos en memoria. La propiedad categoria corresponde a la columna «Departamento».
const registros = [
  { id: 1, nombre: "Ana Gil", categoria: "Compras" },
  { id: 3, nombre: "Lucas Rey", categoria: "Ventas" },
  { id: 5, nombre: "Ana Gil", categoria: "Soporte" },
];
let siguienteId = 7;
let idEnEdicion = null

function actualizarListado(datos) {
  cuerpoTabla.textContent = "";
  for (const el of datos) {
    const fila = document.createElement("tr");
    const tdNombre = document.createElement("td"); tdNombre.textContent = el.nombre
    const tdCategoria = document.createElement("td"); tdCategoria.textContent = el.categoria
    const tdAcciones = document.createElement("td");
    const btnEliminar = document.createElement("button"); btnEliminar.type = "button"; btnEliminar.textContent = "Eliminar"
    btnEliminar.addEventListener("click", () => eliminar(el.id))
    const btnEditar = document.createElement("button"); btnEditar.type = "button"; btnEditar.textContent = "Editar"
    btnEditar.addEventListener("click", () => iniciarEdicion(el.id))
    tdAcciones.append(btnEliminar, btnEditar)
    fila.append(tdNombre, tdCategoria, tdAcciones)
    cuerpoTabla.append(fila)
  }
  if (datos.length === 0) {
     estadoListado.textContent = "No hay registros"
    
  } else {
    estadoListado.textContent = "Total de registros: " + datos.length
  }
  
}

function mostrarFormulario() {
  vistaFormulario.hidden = false
  vistaListado.hidden = true

  
}

function mostrarListado() {
  vistaFormulario.hidden = true
  vistaListado.hidden = false
  actualizarListado(registros)
} 

function eliminar(id) {
  const posicion = registros.findIndex((i) => i.id === id)
  if (posicion === -1) {
    return;
    
  }
  registros.splice(posicion, 1)
  actualizarListado(registros)

}

function iniciarEdicion(id) {
  const editando = registros.find((i) => i.id === id)

  mostrarFormulario()
  campoNombre.value = editando.nombre
  campoCategoria.value = editando.categoria
  tituloFormulario.textContent = "Editar empleado"
  btnGuardar.textContent = "Guardar cambios"
  
}

actualizarListado(registros);
btnAñadir.addEventListener("click", mostrarFormulario)
btnCancelar.addEventListener("click", mostrarListado)