// 1. LA MEMORIA: lo que el juego necesita recordar.
let dinero = 0;
let tapaActual = 0;     // qué tapa de la carta servimos (la 0 es la tortilla)
let extraCocina = 0;    // cuánto dinero de más da cada tapa gracias a la cocina
let precioCocina = 10;  // cuánto cuesta la próxima mejora
let camareros = 0;      // cuántos camareros trabajan en el bar
let precioCamarero = 25; // cuánto cuesta contratar al próximo

// 2. LAS PIEZAS: buscamos en la página lo que vamos a usar.
const textoDinero = document.getElementById("dinero");
const textoValor = document.getElementById("valor-tapa");
const textoNombre = document.getElementById("nombre-tapa");
const textoProgreso = document.getElementById("progreso");
const textoTapaNueva = document.getElementById("tapa-nueva-nombre");
const textoPrecioTapa = document.getElementById("tapa-nueva-precio");
const dibujoTapa = document.getElementById("dibujo-tapa");
const textoPrecio = document.getElementById("precio-cocina");
const textoCamareros = document.getElementById("camareros");
const textoPrecioCamarero = document.getElementById("precio-camarero");
const botonPlato = document.getElementById("plato");
const botonTapa = document.getElementById("tapa-nueva");
const botonCocina = document.getElementById("mejor-cocina");
const botonCamarero = document.getElementById("camarero");

// 3. LAS REGLAS: qué pasa cuando el jugador hace algo.
function valorTapa() {
  return tapas[tapaActual].valor + extraCocina;
}

function servirTapa() {
  dinero = dinero + valorTapa();
  actualizarPantalla();
}

function comprarCocina() {
  // Solo se compra SI hay dinero suficiente.
  if (dinero >= precioCocina) {
    dinero = dinero - precioCocina;
    extraCocina = extraCocina + 1;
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

function desbloquearTapa() {
  const siguiente = tapas[tapaActual + 1];
  // Hacen falta dos cosas: que quede alguna tapa Y (&&) que llegue el dinero.
  if (siguiente && dinero >= siguiente.precio) {
    dinero = dinero - siguiente.precio;
    tapaActual = tapaActual + 1;
    actualizarPantalla();
  }
}

// Cada camarero sirve una tapa. Esta regla no la activa el jugador, sino el reloj.
function trabajarCamareros() {
  dinero = dinero + camareros * valorTapa();
  actualizarPantalla();
}

// 4. LA PANTALLA: escribe en la página lo que hay en la memoria.
function actualizarPantalla() {
  textoDinero.textContent = dinero;
  textoValor.textContent = valorTapa();
  textoNombre.textContent = tapas[tapaActual].nombre;
  textoProgreso.textContent = tapaActual + " de " + (tapas.length - 1);
  dibujoTapa.className = "porcion " + tapas[tapaActual].dibujo;
  botonPlato.setAttribute("aria-label", "Servir: " + tapas[tapaActual].nombre);
  textoPrecio.textContent = precioCocina;
  textoCamareros.textContent = camareros;
  textoPrecioCamarero.textContent = precioCamarero;
  botonCocina.disabled = dinero < precioCocina; // apagado si no llega el dinero
  botonCamarero.disabled = dinero < precioCamarero;

  const siguiente = tapas[tapaActual + 1];
  if (siguiente) {
    textoTapaNueva.textContent = siguiente.nombre + " (" + siguiente.comunidad + ")";
    textoPrecioTapa.textContent = "Precio: " + siguiente.precio + " €";
    botonTapa.disabled = dinero < siguiente.precio;
  } else {
    textoTapaNueva.textContent = "Carta completa";
    textoPrecioTapa.textContent = "Ya tienes todas las tapas";
    botonTapa.disabled = true;
  }
}

// 5. LAS CONEXIONES: qué regla se aplica al pulsar cada botón.
botonPlato.addEventListener("click", servirTapa);
botonTapa.addEventListener("click", desbloquearTapa);
botonCocina.addEventListener("click", comprarCocina);
botonCamarero.addEventListener("click", contratarCamarero);

// 6. EL RELOJ: los camareros trabajan cada 1000 milisegundos (1 segundo).
setInterval(trabajarCamareros, 1000);

// Al abrir el juego, dibujamos la pantalla por primera vez.
actualizarPantalla();
