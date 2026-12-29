# FEATURES · Personal Tales (web pública)

Web estática publicada en https://cuentos-dev.daidapartners.com/ (GitHub Pages desde `main`).
Mapa de pantallas y flujos. Actualizado el 25/12/2026 con el rediseño de estilo cómic de superhéroes y el 28/12/2026 con el aviso de alta solo si el servidor la guardó.

## Pantallas

| Pantalla | Ruta | Qué hay |
|---|---|---|
| Portada | `/` | Cabecera «¡Misión!» con la viñeta del niño superhéroe, «Así se hace tu cuento, en 3 pasos», «Tu hijo crece dentro de los cuentos», capítulos, seguridad, lista de espera y contacto. |
| Opinión | `/opinion/` | Dos preguntas opcionales y correo opcional. |
| Privacidad | `/privacidad/` | Resumen «En pocas palabras» y texto de privacidad. |
| Aviso legal | `/aviso-legal/` | Datos de la empresa. |
| No encontrada | `/404.html` | Aviso y botón «Volver al inicio». |

## Estilo

- Cómic de superhéroes de la presentación «Personal Tales · Héroes»: fondo noche `#0f1b3d` con trama de puntos, amarillo `#ffd60a`, rojo `#e63946`, naranja `#ff7a1a`, crema `#fff8e7` y bordes de tinta `#111522` con sombra dura.
- Títulos en Bangers, texto en Barlow y etiquetas y botones en Barlow Condensed (fuentes propias en `assets/fonts/`).
- Viñetas: `assets/heroe.webp`, `assets/familia.webp`, `assets/crece.webp`.

## Flujos

1. **Apuntarse a la lista de espera** (`/`, sección `#lista`): correo obligatorio, nombre opcional, casilla obligatoria «Tengo más de 18 años y he leído cómo cuidáis mis datos» (el enlace «Leer cómo cuidáis mis datos» va en una línea aparte, fuera de la etiqueta de la casilla) y casilla opcional de novedades.
   - Con JavaScript, el envío va a `https://cuentos-que-crecen-dev.daidapartners.com/api/waitlist` sin salir de la página, y la web lee lo que contesta el servidor.
   - El aviso verde debajo del botón solo sale si el servidor confirma que guardó el alta: «¡Gracias…! Hemos recibido tus datos. Ya estás en la lista de espera.»
   - Si el correo ya estaba apuntado, aviso verde amable: «Este correo ya estaba en la lista. ¡No hace falta que te apuntes otra vez!»
   - Si el servidor falla, no se puede leer su respuesta o no hay conexión: aviso rojo «No hemos podido apuntarte. Prueba otra vez en un rato.» y se conservan los datos escritos.
   - Para poder leer la respuesta, el servidor tiene que permitir el origen exacto `https://cuentos-dev.daidapartners.com`. Orden de publicación: primero el servidor, después esta web.
   - Sin JavaScript, el navegador envía el formulario normal y muestra la página de respuesta del servidor.
2. **Dar opinión** (`/opinion/`): mismo comportamiento hacia `https://cuentos-que-crecen-dev.daidapartners.com/api/feedback`. El aviso verde «¡Gracias por tu opinión! Nos ayuda muchísimo.» solo sale si el servidor confirma que la guardó; si falla, aviso rojo «No hemos podido enviar tu opinión. Prueba otra vez en un rato.» y se conservan los datos escritos.
3. **Contacto**: botones y enlaces a `hola@daidapartners.com`.

## Contacto

Único correo público: `hola@daidapartners.com`.

## Textos de la lista de espera (Daida Abuela, 28/12/2026)

- Si el correo se envía vacío, el aviso junto al campo dice «Escribe tu correo electrónico, por favor.». Si está escrito pero mal, sigue «Revisa el correo electrónico: parece que no está bien escrito.».
- En «Resumen sencillo sobre tus datos» (portada y opinión), el primer derecho lleva un ejemplo para distinguirlo del segundo: «Pedir que no uséis mis datos: que dejemos de usarlos del todo, por ejemplo para no mandarte más avisos.»
- El aviso «Esta web no usa cookies…» sale de los pies de la portada, de opinión y del aviso legal; se queda en Privacidad.
- El estilo cómic de superhéroes no cambia.
