/* --------------------- PANELES --------------------- */
const programa = document.getElementById("programa");
const pMenu = document.getElementById("panel-menu");
const pExplorar = document.getElementById("panel-explorar");
const pCuaderno = document.getElementById("panel-cuaderno");
const despedida = document.getElementById("despedida");
const formulario = document.getElementById("formulario");

/* --------------------- BOTONES ---------------------*/
const bExplorar = document.getElementById("explorar");
const bCuaderno = document.getElementById("cuaderno");
const salir = document.getElementById("salir");
const volverExplorar = document.getElementById("volver-explorar");
const volverCuaderno = document.getElementById("volver-cuaderno");

/* --------------------- OTROS --------------------- */
const aviso = document.getElementById("aviso");
const selector = document.getElementById("opcion");
const pregunta1 = document.getElementById("pregunta1");
const pregunta2 = document.getElementById("pregunta2");
// const titulo = document.getElementById("");
const total = document.getElementById("total");

function mostrarExplorar() {
  pMenu.hidden = true;
  pExplorar.hidden = false;
  pCuaderno.hidden = true;
  if (hallazgos.length >= 2) {
    aviso.textContent =
      "Correcto! has conseguido: ANTENA\nBaliza encendida. Rescate en camino";
    
  }
}

function mostrarCuaderno() {
  pMenu.hidden = true;
  pExplorar.hidden = true;
  pCuaderno.hidden = false;
  total.textContent = hallazgos.length;
  console.table(hallazgos);
}

function volverMenu() {
  pMenu.hidden = false;
  pExplorar.hidden = true;
  pCuaderno.hidden = true;
  aviso.textContent = "";
}

function salirPrograma() {
  programa.hidden = true;
  despedida.hidden = false;
  aviso.textContent = "";
}

const hallazgos = [];
let id = 1;

function procesarRespuesta(evento) {
  evento.preventDefault();

  const respuesta = selector.value;

  if (respuesta === "") {
    aviso.textContent = "Selecciona una opción";
    return;
  } else {
    aviso.textContent = "";
  }

  if (hallazgos.length == 0) {
    if (respuesta !== "sol") {
      aviso.textContent = "Prueba otra vez";
      return;
    }
    pregunta1.hidden = true;
    pregunta2.hidden = false;
    const pieza = {
      id: id,
      pieza: "batería",
    };
    hallazgos.push(pieza);

    aviso.textContent = "Correcto! has conseguido: BATERIA";

    id++;
    
  } else {
    if (respuesta !== "luna") {
      aviso.textContent = "Prueba otra vez";
      return;
    }
    pregunta2.hidden = true;
    const pieza2 = {
      id: id,
      pieza: "antena",
    };
    hallazgos.push(pieza2);
    id++;

    formulario.hidden = true;
    aviso.textContent =
      "Correcto! has conseguido: ANTENA\nBaliza encendida. Rescate en camino";
  }
  formulario.reset()
}
bExplorar.addEventListener("click", () => mostrarExplorar());
bCuaderno.addEventListener("click", () => mostrarCuaderno());
volverExplorar.addEventListener("click", () => volverMenu());
volverCuaderno.addEventListener("click", () => volverMenu());
salir.addEventListener("click", () => salirPrograma());
formulario.addEventListener("submit", (evento) => procesarRespuesta(evento));
