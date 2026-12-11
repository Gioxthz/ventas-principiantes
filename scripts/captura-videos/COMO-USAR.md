# Capturar y analizar reels (IG / TikTok / FB) desde el Chrome del usuario

Sirve para estudiar videos de referencia cuadro por cuadro sin descargarlos. También se puede bajar con yt-dlp (ver 02).

1. Levantar el servidor local (guarda las imágenes en `srv\`):
   `Start-Process powershell -WindowStyle Hidden -ArgumentList "-NoProfile","-File","<esta carpeta>\serve.ps1","<esta carpeta>\srv"`
   Copiar `recv.html` dentro de `srv\`.
2. Con Claude in Chrome, abrir el reel y esperar 8–10 s.
3. La CSP de Instagram, TikTok y FB bloquea `fetch` a localhost. Por eso se usa una **ventana emergente** `recv` que recibe las imágenes por `postMessage`. Para que el navegador no la bloquee:
   - Inyectar un botón rojo fijo de 200×200 en la esquina superior izquierda que haga `window.open('http://localhost:8765/recv.html','recv','width=200,height=200')`.
   - Hacer **clic real** con la herramienta computer en (100,100).
   - Esto hay que repetirlo en cada sitio nuevo.
4. Pegar el contenido de `captura.js` y llamar a `capF('nombre', 0, 1.0)`, que toma un cuadro cada 1 s en hojas de 8 cuadros. Para subtítulos usar `capS('nombre', yInicio, alto, 0)`, una tira por cada 0.22 s.
   - Los subtítulos cambian de lugar según el creador (0.665 = centro-abajo, 0.715 o 0.855 = abajo). Revisar un cuadro primero.
5. **Capturar reproduciendo, no saltando**: en Instagram los saltos (`seek`) congelan el video. Si se congela, recargar y recapturar desde el segundo donde se quedó (`capF('nombreB', segundo, 1.0)`).
6. Leer las imágenes `srv\f_nombre*.jpg` y anotar guion, estructura, estilo y claves en `estilo.md` o en el análisis.
