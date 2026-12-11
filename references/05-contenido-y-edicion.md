# 05 · Contenido que vende y edición

## Reglas
- En IG, TikTok y la página: **solo fotos de producto no vende**. Publicar **video, mínimo 1 al día**. La pena no es excusa: si no quieres salir, graba POV o solo manos con voz en off.
- Contestar todos los mensajes que lleguen por los videos.
- Cada video se publica el mismo día en **TikTok, Reel de la página y Reel de IG**.
- Gancho en la primera frase de la voz y subtítulos grandes palabra por palabra **solo abajo**. Arriba, solo datos de la toma (horas, burbujas de mensajes, cifras).

## Estructura probada de la serie (video "Días 1, 2 y 3", 54 s)
1. Gancho: "Día uno, dos y tres vendiendo ropa desde cero."
2. Lo que pasó, con capturas del proceso (página, Marketplace, grupos). En los días sin venta, contarlo tal cual: revisar el celular "hora tras hora" (relojes 9:00 AM → 10:00 PM), mensajes que llegan ("¿Sigue disponible?", "¿Dónde entregas?" en burbujas azules) y "0 VENTAS".
3. Emoción honesta: "¿Me desanimé? Tantito, no les voy a mentir. Pero aquí sigo."
4. Ánimo, pegado a lo anterior (frase personal opcional): "Y este negocio va a salir adelante."
5. Comunidad: "Si tú también quieres aprender a crear tu página de ventas desde cero, paso a paso y de la mano, sígueme."
6. Venta: "Y si te gustó alguna prenda, mándame mensaje."
7. Gancho al siguiente video, al final: "¿Quieres saber qué pasó el día cinco? Acompáñame en el siguiente video." Debe sonar a cierre; luego 1 s de fundido a negro.
Voz: ElevenLabs, platicada ("no les voy a mentir", "tantito"), estabilidad ~35 %. Si tomas a otro creador como referencia, copia el estilo, no la voz.
No mencionar la creación de perfiles nuevos. Tomas: fondo difuminado + foto con zoom o paneo y fundidos de 0.25 s (plantilla `scripts/editor/plantilla-video-fotos.mjs`).

## Videos que más venden (en orden de prioridad)
| # | Video | Cómo | Referencia |
|---|---|---|---|
| 1 | **Empacando pedidos** | Grabar CADA venta: doblar → empacar con logo o tarjeta → entregar en metro o paquetería. 15–30 s, edición mínima, sin datos del cliente | @ricktello: de $3k a $50k por semana con este formato |
| 2 | **Día de entregas (POV)** | Recorrido en metro o Metrobús con la bolsa de pedidos. Texto "Día de Entregas" al inicio, estaciones visibles, tomas de 1–3 s, música en tendencia, meme de cansancio al final. CTA: "Entrego [días] en [líneas]" | TikTok @beeco0l_ |
| 3 | Prenda puesta o detalle de tela | Manos + voz en off (ElevenLabs) o video con IA (Flow) | — |
| 4 | Serie "Día N vendiendo ropa desde cero" | Gancho con número o resultado; números reales en libreta; prueba (chats, saldo); cierre "te veo mañana" | @elmanualdediego (sus videos más virales: el cierre del reto y el día 4) |

Hashtags base: `#ropa<ciudad> #entregas<ciudad> #<tutienda>` + la prenda (`#chamarras`, `#jeans`, `#sudaderas`).
Material para la serie "Día N": capturas del proceso en `%USERPROFILE%\Editor de IA\Videos crudos\capturas-proceso\`.

## Editor de video con IA (flujo)
Carpetas en `%USERPROFILE%\Editor de IA\`: `Videos crudos\` (tomas del usuario), `Referencias\` (videos a imitar) y `Exports\` (finales, 1080×1920).
1. **Referencias**: bajar con yt-dlp o capturar con `scripts\captura-videos\` (de esta skill).
2. **estilo.md**: Claude analiza las referencias cuadro por cuadro y guarda el estilo: cada cuánto cambia la imagen, animaciones, tipo de subtítulo y colores. Ejemplo: cambio de imagen cada 2–6 s, algo nuevo cada 1 s, subtítulos de 1 palabra en serif con claves en amarillo.
3. **Edición**: cortar y unir con FFmpeg WASM; subtítulos con Whisper → alinear al guion → `subs-ass.mjs`; textos de datos con ASS; fundidos `xfade`; final con fade.
4. **Autorrevisión 3 veces** antes de entregar: textos dentro de márgenes, subtítulos iguales al guion, duración ≤60 s, transiciones y final suave.
5. **Correcciones del usuario**: captura del error + instrucción concreta ("el título se sale del margen derecho, bájalo"). "Arréglalo" no sirve.
6. Herramientas: ver `02-herramientas-edicion.md`.

## Otras herramientas de contenido
Nano Banana (mockups y fotos) · Google Flow (video con IA) · ElevenLabs (voz, música, efectos) · Higgsfield (respaldo) · Canva · CapCut celular.
