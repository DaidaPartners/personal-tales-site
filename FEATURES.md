# FEATURES · Personal Tales (web pública)

Web estática publicada en https://cuentos-dev.daidapartners.com/ (GitHub Pages desde `main`).
Mapa de pantallas y flujos. Actualizado el 25/12/2026 con el rediseño de estilo cómic de superhéroes.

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
   - Con JavaScript, el envío va a `https://cuentos-que-crecen-dev.daidapartners.com/api/waitlist` sin salir de la página; el mensaje de gracias aparece debajo del botón.
   - Sin JavaScript, el navegador envía el formulario normal y muestra la página de respuesta del servidor.
2. **Dar opinión** (`/opinion/`): mismo comportamiento hacia `https://cuentos-que-crecen-dev.daidapartners.com/api/feedback`.
3. **Contacto**: botones y enlaces a `hola@daidapartners.com`.

## Contacto

Único correo público: `hola@daidapartners.com`.
