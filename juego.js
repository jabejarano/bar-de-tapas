// 1. LA MEMORIA: lo que el juego necesita recordar.
let dinero = 0;
let valorTortilla = 1;  // cuánto dinero da cada tortilla
let precioCocina = 10;  // cuánto cuesta la próxima mejora
let camareros = 0;      // cuántos camareros trabajan en el bar
let precioCamarero = 25; // cuánto cuesta contratar al próximo

// 2. LAS PIEZAS: buscamos en la página lo que vamos a usar.
const textoDinero = document.getElementById("dinero");
const textoValor = document.getElementById("valor-tortilla");
const textoPrecio = document.getElementById("precio-cocina");
const textoCamareros = document.getElementById("camareros");
const textoPrecioCamarero = document.getElementById("precio-camarero");
const botonTortilla = document.getElementById("tortilla");
const botonCocina = document.getElementById("mejor-cocina");
const botonCamarero = document.getElementById("camarero");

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

function contratarCamarero() {
  if (dinero >= precioCamarero) {
    dinero = dinero - precioCamarero;
    camareros = camareros + 1;
    precioCamarero = Math.ceil(precioCamarero * 1.5);
    actualizarPantalla();
  }
}

// Cada camarero sirve una tortilla. Esta regla no la activa el jugador, sino el reloj.
function trabajarCamareros() {
  dinero = dinero + camareros * valorTortilla;
  actualizarPantalla();
}

// 4. LA PANTALLA: escribe en la página lo que hay en la memoria.
function actualizarPantalla() {
  textoDinero.textContent = dinero;
  textoValor.textContent = valorTortilla;
  textoPrecio.textContent = precioCocina;
  textoCamareros.textContent = camareros;
  textoPrecioCamarero.textContent = precioCamarero;
  botonCocina.disabled = dinero < precioCocina; // apagado si no llega el dinero
  botonCamarero.disabled = dinero < precioCamarero;
}

// 5. LAS CONEXIONES: qué regla se aplica al pulsar cada botón.
botonTortilla.addEventListener("click", servirTortilla);
botonCocina.addEventListener("click", comprarCocina);
botonCamarero.addEventListener("click", contratarCamarero);

// 6. EL RELOJ: los camareros trabajan cada 1000 milisegundos (1 segundo).
setInterval(trabajarCamareros, 1000);

// Al abrir el juego, dibujamos la pantalla por primera vez.
actualizarPantalla();
