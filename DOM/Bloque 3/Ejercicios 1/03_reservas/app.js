// 03 · Reservas de salas — Cierre de grupo
// Lee el enunciado en index.html. Trabaja únicamente en este archivo.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const botonAnadir = document.querySelector("#anadir");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");
const avisoFormulario = document.querySelector("#aviso-formulario");
const estadoListado = document.querySelector("#estado-listado");

const reservas = [];
let siguienteId = 1;

function actualizarTotal() {
    estadoListado.textContent = "Reservas confirmadas · " + reservas.length;
}

function mostrarFormulario() {
    avisoFormulario.textContent = "";
    vistaListado.hidden = true;
    vistaFormulario.hidden = false;
    campoNombre.focus();
}

function mostrarListado() {
    formulario.reset();
    avisoFormulario.textContent = "";
    vistaFormulario.hidden = true;
    vistaListado.hidden = false;
    console.log(reservas);
    
}

function guardarReserva(evento) {
    evento.preventDefault();

    const nombre = campoNombre.value.trim();
    const categoria = campoCategoria.value;

    if (nombre === "") {
        avisoFormulario.textContent = "Introduce el responsable";
        campoNombre.focus();
        return;
    }

    if (categoria === "") {
        avisoFormulario.textContent = "Selecciona la sala";
        campoCategoria.focus();
        return;
    }

    // Si se rechaza, se conserva el borrador tal cual
    if (!window.confirm("¿Guardar la reserva?")) return;

    reservas.push({
        id: siguienteId++,
        responsable: nombre,
        sala: categoria
    });

    actualizarTotal();
    mostrarListado();
}

formulario.addEventListener("submit", guardarReserva);
botonAnadir.addEventListener("click", mostrarFormulario);
botonCancelar.addEventListener("click", mostrarListado);

actualizarTotal();
