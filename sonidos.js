// LOS SONIDOS: no hay archivos de audio, el navegador fabrica cada nota.

// Cada sonido es una ficha:
//   notas:    qué notas suenan, una detrás de otra (número más alto = más aguda)
//   duracion: cuántos segundos dura cada nota
//   volumen:  de 0 (nada) a 1 (muy fuerte)
const sonidos = {
  servir: { notas: [520], duracion: 0.08, volumen: 0.12 },
  comprar: { notas: [660, 990], duracion: 0.09, volumen: 0.15 },
  tapaNueva: { notas: [523, 659, 784], duracion: 0.12, volumen: 0.18 },
  victoria: { notas: [523, 659, 784, 1047, 784, 1047], duracion: 0.16, volumen: 0.2 }
};

let audio = null; // el "altavoz" del juego: se enciende con el primer sonido
let sonidoActivado = localStorage.getItem("bar-de-tapas-sonido") !== "no";

function tocar(nombre) {
  if (sonidoActivado) {
    // Los navegadores solo dejan sonar a una página después de que la pulses.
    if (!audio) {
      audio = new AudioContext();
    }
    audio.resume();

    const sonido = sonidos[nombre];
    // i es la posición de la nota: cada una espera a que acaben las anteriores.
    sonido.notas.forEach((nota, i) => {
      tocarNota(nota, i * sonido.duracion, sonido.duracion, sonido.volumen);
    });
  }
}

function tocarNota(nota, espera, duracion, volumen) {
  const inicio = audio.currentTime + espera;
  const fin = inicio + duracion;
  const instrumento = audio.createOscillator(); // lo que vibra y hace la nota
  const mando = audio.createGain();             // el mando del volumen

  instrumento.type = "triangle"; // prueba con "square", "sawtooth" o "sine"
  instrumento.frequency.value = nota;
  mando.gain.setValueAtTime(volumen, inicio);
  mando.gain.exponentialRampToValueAtTime(0.001, fin); // se va apagando

  // Como enchufar cables: instrumento -> mando del volumen -> altavoces.
  instrumento.connect(mando);
  mando.connect(audio.destination);
  instrumento.start(inicio);
  instrumento.stop(fin);
}

// EL BOTÓN DE SILENCIAR
const botonSonido = document.getElementById("sonido");

function cambiarSonido() {
  sonidoActivado = !sonidoActivado; // ! significa "lo contrario": de sí a no, y de no a sí
  localStorage.setItem("bar-de-tapas-sonido", sonidoActivado ? "si" : "no");
  dibujarBotonSonido();
}

function dibujarBotonSonido() {
  botonSonido.textContent = sonidoActivado ? "🔊" : "🔇";
  botonSonido.setAttribute("aria-label", sonidoActivado ? "Silenciar" : "Activar sonido");
}

botonSonido.addEventListener("click", cambiarSonido);
dibujarBotonSonido();
