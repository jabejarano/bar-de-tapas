# Bar de Tapas

Un juego de clics para el navegador: sirve tapas, gana dinero y completa la carta para tener el mejor bar de España.

**[Jugar ahora](https://jabejarano.github.io/bar-de-tapas/)**

Está hecho con HTML, CSS y JavaScript, sin librerías ni archivos de imagen o audio: las tapas se dibujan con CSS y los sonidos los genera el navegador.

## Cómo jugar

Juega en la web o descarga el proyecto y abre `index.html` en el navegador. No hay que instalar nada.

1. Pulsa el plato para servir una tapa y ganar dinero.
2. Gasta el dinero en mejoras:
   - **Mejor cocina:** cada tapa da 1 € más. Empieza costando 10 €.
   - **Contratar camarero:** sirve 1 tapa por segundo sin que pulses. Empieza costando 25 €.
3. Desbloquea todas las tapas para ganar.

El precio de cada mejora sube un 50 % con cada compra.

## La carta

| Tapa | Comunidad | Valor inicial | Precio |
| --- | --- | ---: | ---: |
| Tortilla | – | 1 € | Gratis |
| Salmorejo | Andalucía | 5 € | 100 € |
| Bocadillo de calamares | Madrid | 15 € | 500 € |
| Pulpo á feira | Galicia | 40 € | 2000 € |

## Otras funciones

- La partida se guarda sola en el navegador.
- Al ganar se muestran el tiempo jugado y las tapas servidas.
- El sonido se puede silenciar.
- Las animaciones se reducen si el sistema tiene activada la opción de reducir movimiento.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | La página y sus botones |
| `estilos.css` | El aspecto, los dibujos de las tapas y las animaciones |
| `tapas.js` | La carta: nombre, comunidad, valor y precio de cada tapa |
| `sonidos.js` | Los sonidos y el botón de silenciar |
| `juego.js` | Las reglas, la pantalla y la partida guardada |

Para añadir una tapa, crea su ficha en `tapas.js` y su dibujo en `estilos.css`.
