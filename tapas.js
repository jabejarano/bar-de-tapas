// LA CARTA: las tapas del juego, en el orden en que se desbloquean.
// Cada tapa es una "ficha" con estos datos:
//   nombre:    cómo se llama
//   comunidad: de dónde es (la tortilla no tiene: es la tapa inicial)
//   valor:     cuánto dinero da al servirla, sin contar las mejoras de cocina
//   precio:    cuánto cuesta desbloquearla
//   dibujo:    qué estilo de estilos.css la dibuja
const tapas = [
  { nombre: "Tortilla", comunidad: "", valor: 1, precio: 0, dibujo: "tortilla" },
  { nombre: "Salmorejo", comunidad: "Andalucía", valor: 5, precio: 100, dibujo: "salmorejo" },
  { nombre: "Bocadillo de calamares", comunidad: "Madrid", valor: 15, precio: 500, dibujo: "calamares" },
  { nombre: "Pulpo á feira", comunidad: "Galicia", valor: 40, precio: 2000, dibujo: "pulpo" }
];
