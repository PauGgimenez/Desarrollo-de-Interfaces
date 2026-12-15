/* Al abrir, el indicador dice «Sin seleccionar». Con «Lectura», cambia el
mensaje a «Modo lectura» y aplica al indicador la clase .lectura
(borde azul). Con «Proyección», cambia el mensaje a «Modo proyección»
y aplica .proyeccion (borde violeta). Al cambiar de modo, el indicador
debe quedarse solo con la clase del nuevo modo, además de su clase base.
Prueba Lectura, Proyección y Lectura otra vez. */

// Escribe aquí tu solución. Consulta el enunciado del examen.

const indicador = document.getElementById("indicador");
const lectura = document.getElementById("lectura");
const proyeccion = document.getElementById("proyeccion");

lectura.addEventListener("click", () => {
  indicador.classList.remove("proyeccion");
  indicador.classList.add("lectura");
  indicador.textContent = "Modo lectura"
});

proyeccion.addEventListener("click", () => {
  indicador.classList.remove("lectura");
  indicador.classList.add("proyeccion");
    indicador.textContent = "Modo proyeccion"
});
