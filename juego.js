// 1. LA MEMORIA: cuánto dinero tenemos. Empezamos con 0.
let dinero = 0;

// 2. LAS PIEZAS: buscamos en la página lo que vamos a usar.
const textoDinero = document.getElementById("dinero");
const botonTortilla = document.getElementById("tortilla");

// 3. LA REGLA: qué pasa al servir una tortilla.
function servirTortilla() {
  dinero = dinero + 1;
  textoDinero.textContent = dinero;
}

// 4. LA CONEXIÓN: cuando se pulse el botón, se aplica la regla.
botonTortilla.addEventListener("click", servirTortilla);
