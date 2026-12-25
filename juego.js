// 1. LA MEMORIA: lo que el juego necesita recordar.
let dinero = 0;
let tapaActual = 0;     // qué tapa de la carta servimos (la 0 es la tortilla)
let extraCocina = 0;    // cuánto dinero de más da cada tapa gracias a la cocina
let precioCocina = 10;  // cuánto cuesta la próxima mejora
let camareros = 0;      // cuántos camareros trabajan en el bar
let precioCamarero = 25; // cuánto cuesta contratar al próximo
let tapasServidas = 0;  // cuántas tapas se han servido en total
let segundos = 0;       // cuánto tiempo llevamos jugando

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
const zonaPlato = document.getElementById("zona-plato");
const botonTapa = document.getElementById("tapa-nueva");
const botonCocina = document.getElementById("mejor-cocina");
const botonCamarero = document.getElementById("camarero");
const botonReiniciar = document.getElementById("reiniciar");
const ventanaVictoria = document.getElementById("victoria");
const textoTiempo = document.getElementById("victoria-tiempo");
const textoServidas = document.getElementById("victoria-tapas");
const botonSeguir = document.getElementById("seguir");
const botonOtraVez = document.getElementById("otra-vez");

// 3. LAS REGLAS: qué pasa cuando el jugador hace algo.
function valorTapa() {
  return tapas[tapaActual].valor + extraCocina;
}

function servirTapa() {
  dinero = dinero + valorTapa();
  tapasServidas = tapasServidas + 1;
  actualizarPantalla();
  animarGanancia();
  animarPlato();
  tocar("servir");
}

function comprarCocina() {
  // Solo se compra SI hay dinero suficiente.
  if (dinero >= precioCocina) {
    dinero = dinero - precioCocina;
    extraCocina = extraCocina + 1;
    precioCocina = Math.ceil(precioCocina * 1.5); // sube un 50 %, redondeando hacia arriba
    actualizarPantalla();
    tocar("comprar");
  }
}

function contratarCamarero() {
  if (dinero >= precioCamarero) {
    dinero = dinero - precioCamarero;
    camareros = camareros + 1;
    precioCamarero = Math.ceil(precioCamarero * 1.5);
    actualizarPantalla();
    tocar("comprar");
  }
}

function desbloquearTapa() {
  const siguiente = tapas[tapaActual + 1];
  // Hacen falta dos cosas: que quede alguna tapa Y (&&) que llegue el dinero.
  if (siguiente && dinero >= siguiente.precio) {
    dinero = dinero - siguiente.precio;
    tapaActual = tapaActual + 1;
    actualizarPantalla();
    // ¿Era la última de la carta? Entonces has ganado.
    if (tapaActual === tapas.length - 1) {
      mostrarVictoria();
      tocar("victoria");
    } else {
      tocar("tapaNueva");
    }
  }
}

// Cada camarero sirve una tapa. Esta regla no la activa el jugador, sino el reloj.
function trabajarCamareros() {
  dinero = dinero + camareros * valorTapa();
  tapasServidas = tapasServidas + camareros;
  actualizarPantalla();
}

function contarTiempo() {
  segundos = segundos + 1;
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

function mostrarVictoria() {
  const minutos = Math.floor(segundos / 60); // los minutos enteros
  const resto = segundos % 60;               // los segundos que sobran
  textoTiempo.textContent = minutos + " min " + resto + " s";
  textoServidas.textContent = tapasServidas;
  ventanaVictoria.showModal();
}

// Un "+5 €" que sale volando del plato y desaparece.
function animarGanancia() {
  const texto = document.createElement("span"); // crea una pieza nueva para la página
  texto.className = "ganancia";
  texto.textContent = "+" + valorTapa() + " €";
  // Un sitio al azar, entre el 30 % y el 70 % del ancho, para que no salgan todos encima.
  texto.style.left = 30 + Math.random() * 40 + "%";
  zonaPlato.append(texto);
  // Al terminar de volar se borra, para no llenar la página de textos invisibles.
  texto.addEventListener("animationend", () => texto.remove());
}

// El plato rebota: se encoge, se pasa un poco de grande y vuelve a su tamaño.
function animarPlato() {
  // Hay personas que se marean con el movimiento y lo desactivan en su ordenador.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    botonPlato.animate({ scale: [0.94, 1.05, 1] }, 180); // 180 milisegundos
  }
}

// 5. LA PARTIDA GUARDADA: localStorage es la libreta que el navegador reserva a esta página.
function guardarPartida() {
  const partida = { dinero, tapaActual, extraCocina, precioCocina, camareros, precioCamarero, tapasServidas, segundos };
  // La libreta solo admite texto: JSON.stringify convierte la ficha en texto.
  localStorage.setItem("bar-de-tapas", JSON.stringify(partida));
}

function cargarPartida() {
  const texto = localStorage.getItem("bar-de-tapas");
  // La primera vez que se juega no hay nada apuntado.
  if (texto) {
    const partida = JSON.parse(texto); // el camino contrario: de texto a ficha
    dinero = partida.dinero;
    tapaActual = partida.tapaActual;
    extraCocina = partida.extraCocina;
    precioCocina = partida.precioCocina;
    camareros = partida.camareros;
    precioCamarero = partida.precioCamarero;
    // Las partidas antiguas no tienen estos dos datos: "?? 0" significa "y si falta, pon 0".
    tapasServidas = partida.tapasServidas ?? 0;
    segundos = partida.segundos ?? 0;
  }
}

function empezarDeNuevo() {
  if (confirm("¿Seguro que quieres empezar de nuevo? Perderás esta partida.")) {
    // Los mismos valores que al principio de este archivo.
    dinero = 0;
    tapaActual = 0;
    extraCocina = 0;
    precioCocina = 10;
    camareros = 0;
    precioCamarero = 25;
    tapasServidas = 0;
    segundos = 0;
    ventanaVictoria.close();
    guardarPartida();
    actualizarPantalla();
  }
}

// 6. LAS CONEXIONES: qué regla se aplica al pulsar cada botón.
botonPlato.addEventListener("click", servirTapa);
botonTapa.addEventListener("click", desbloquearTapa);
botonCocina.addEventListener("click", comprarCocina);
botonCamarero.addEventListener("click", contratarCamarero);
botonReiniciar.addEventListener("click", empezarDeNuevo);
botonOtraVez.addEventListener("click", empezarDeNuevo);
botonSeguir.addEventListener("click", () => ventanaVictoria.close());
window.addEventListener("pagehide", guardarPartida); // al cerrar o recargar la página

// 7. EL RELOJ: los camareros trabajan cada 1000 milisegundos (1 segundo).
setInterval(trabajarCamareros, 1000);
setInterval(contarTiempo, 1000);
setInterval(guardarPartida, 1000); // y la partida se guarda sola con el mismo ritmo

// Al abrir el juego: recuperamos la partida y dibujamos la pantalla.
cargarPartida();
actualizarPantalla();
