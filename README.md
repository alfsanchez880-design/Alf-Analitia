# AnalytIA · web

Web corporativa de AnalytIA (analytia.net). Página estática: `index.html` con `css/`, `js/`, `img/` y `video/`.

## Ver en local

```
python3 -m http.server 8000
```

y abre http://localhost:8000. Abrir `index.html` con doble clic también funciona, pero algunas animaciones que leen los píxeles de las imágenes solo se ven servidas desde un servidor.

## Mejoras del 13 de diciembre de 2026

- Vídeo de la Tierra de noche en la portada, por debajo de la A (`video/tierra.mp4`, bucle de ida y vuelta de 20 s sin corte).
- Botones con borde casi invisible que se ilumina al pasar el cursor.
- Destello que recorre los botones al pasar el cursor.
- Grano de película muy fino (`img/grano.png`).
- Fluidez: la animación de la A y el vídeo se pausan cuando no están a la vista, y el eco de los titulares solo se calcula en los visibles.
- FAQ: el título se queda fijo a la izquierda con una órbita de luz, y cada pregunta es una tarjeta que se abre con suavidad (una abierta cada vez).
- Detector de oportunidades: barra de progreso de las cuatro preguntas, respuestas elegidas resaltadas con check, radar animado que va descubriendo sectores y tareas mientras no hay sector elegido y resultado que entra en cascada.
- Las imágenes de «Cuatro servicios, un solo equipo» y la A se muestran aunque el navegador bloquee la lectura de píxeles.

Estilos y script de estas mejoras: `css/mejoras.css` y `js/mejoras.js`.

Vídeo de fondo: biblioteca gratuita de motionsites.ai/backgrounds.

## Seguridad (diciembre de 2026)
- `_headers`: cabeceras para Cloudflare Pages (CSP estricta, HSTS, anti-iframe, nosniff, COOP/CORP). Solo se permiten scripts propios más Cloudflare Web Analytics y Turnstile.
- Tipografías alojadas en `fonts/` (ya no se cargan de Google Fonts).
- Enlaces mal formados (`#%`, `#__proto__`) ya no rompen la página ni el formulario.
- El formulario de contacto declara `method="post" action="/api/contacto"`: si el JavaScript falla, los datos nunca acaban en la URL.
- Sin código en línea (`onsubmit`) ni HTML construido desde texto.
