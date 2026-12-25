// 1. LA MEMORIA: lo que el juego necesita recordar.
let dinero = 0;
let valorTortilla = 1;  // cuánto dinero da cada tortilla
let precioCocina = 10;  // cuánto cuesta la próxima mejora

// 2. LAS PIEZAS: buscamos en la página lo que vamos a usar.
const textoDinero = document.getElementById("dinero");
const textoValor = document.getElementById("valor-tortilla");
const textoPrecio = document.getElementById("precio-cocina");
const botonTortilla = document.getElementById("tortilla");
const botonCocina = document.getElementById("mejor-cocina");

// 3. LAS REGLAS: qué pasa cuando el jugador hace algo.
function servirTortilla() {
  dinero = dinero + valorTortilla;
  actualizarPantalla();
}

function comprarCocina() {
  // Solo se compra SI hay dinero suficiente.
  if (dinero >= precioCocina) {
    dinero = dinero - precioCocina;
    valorTortilla = valorTortilla + 1;
    precioCocina = Math.ceil(precioCocina * 1.5); // sube un 50 %, redondeando hacia arriba
    actualizarPantalla();
  }
}

// 4. LA PANTALLA: escribe en la página lo que hay en la memoria.
function actualizarPantalla() {
  textoDinero.textContent = dinero;
  textoValor.textContent = valorTortilla;
  textoPrecio.textContent = precioCocina;
  botonCocina.disabled = dinero < precioCocina; // apagado si no llega el dinero
}

// 5. LAS CONEXIONES: qué regla se aplica al pulsar cada botón.
botonTortilla.addEventListener("click", servirTortilla);
botonCocina.addEventListener("click", comprarCocina);

// Al abrir el juego, dibujamos la pantalla por primera vez.
actualizarPantalla();
