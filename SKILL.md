---
name: ventas-principiantes
description: Operación diaria para vender ropa desde cero (chamarras, mezclilla, sudaderas, gorros…) en Facebook Marketplace, grupos de FB, Instagram y TikTok, con el método de 30 días "orgánico primero". Úsala SIEMPRE que el usuario hable de su tienda de ropa, Marketplace, "qué me toca hoy", el día N del plan, publicaciones, borradores, títulos, etiquetas o fotos para vender, precios, apartados, entregas en metro, sus cuentas o perfiles de Chrome para vender, calentar cuentas, respuestas a clientes por Messenger o WhatsApp ("¿sigue disponible?", "¿cuánto?"), el control diario, ganadores, anuncios de Meta, o editar reels/videos de venta (empacando pedidos, día de entregas, subtítulos, Whisper, ffmpeg), aunque no nombre la skill.
---

# Ventas para principiantes

Skill para vender ropa de temporada desde cero, primero sin publicidad: **publicar mucho → vender → pedir o surtir → entregar → reinvertir**. Hace cuatro trabajos: plan del día, publicaciones, respuestas a clientes y videos.

Responde **corto y en español**. El usuario quiere acciones y textos listos para copiar, no explicaciones largas.

## Configuración (una sola vez)
Copia `plantillas/Estado de la tienda.md` a tu carpeta de trabajo (`<CARPETA_TIENDA>`) y llénalo: nombre de la tienda, redes, cuentas de venta, catálogo, precios, política de entrega y apartado. Crea también una carpeta privada (`<CARPETA_PRIVADA>`, solo en tu PC, nunca sincronizada a la nube) para contraseñas, teléfonos, proveedores y contactos.

## Al empezar
Lee `<CARPETA_TIENDA>\Estado de la tienda.md`. Ahí está lo vigente: catálogo y precios, política de entrega y apartado, juegos de fotos, borradores, qué cuenta hay en cada Chrome y pendientes. **Lo que dice el Estado manda sobre los ejemplos de esta skill.** Al cerrar la sesión, actualízalo y deja solo lo vigente.

## Reglas que no se rompen
1. **Datos sensibles solo en local.** Contraseñas, correos, teléfonos, contactos, datos de pago y proveedores viven en `<CARPETA_PRIVADA>`. Nunca en la nube, en URLs ni en servicios externos. Si un texto necesita uno de esos datos, deja un marcador (`[DATO DE APARTADO]`) para que lo pegue el usuario.
2. **Cuentas.** La tienda tiene su página de FB, su IG y su TikTok. Marketplace y grupos se trabajan con los perfiles de FB de venta (Cuenta 1, 2 y 3, según el Estado). **El perfil personal del usuario nunca se usa para la tienda.** Cada perfil está en su propio Chrome (`references/01`). Antes de actuar, confirma en pantalla con qué cuenta estás.
3. **Claude no inicia sesión**: no escribe contraseñas ni usa el autollenado del gestor. Si un Chrome pierde la sesión, la vuelve a abrir el usuario.
4. **Buscar la forma, no decir "no se puede".** Otros vendedores ya lo lograron. Ante un límite, adáptate dentro de las reglas de la plataforma: más grupos, fotos y textos distintos, renovar.
5. **No tocar la seguridad de Windows.** Si el Control inteligente de aplicaciones está activo, usa las herramientas de `references/02`.
6. **Publicar, compartir, mandar mensajes o borrar es una acción hacia afuera**: di qué vas a hacer y espera el "sí". Si el usuario ya lo pidió en el mismo mensaje, no vuelvas a preguntar. Los borradores de Marketplace sí se pueden guardar sin preguntar.
7. **Antes de publicar productos, ten la lista** (tipo, costo, tallas, colores, cantidad, fotos). Si falta, pídela en una sola pregunta.
8. Nunca muestres datos de clientes (nombre, chat, dirección) en un video o publicación.

## Dónde está cada cosa
| Necesito… | Leer |
|---|---|
| Cuentas, Chrome de cada perfil, calentamiento, lecciones de Facebook, publicar en las redes, privacidad | `references/01-cuentas-y-conexiones.md` |
| Herramientas de edición que sí corren, instalación, comandos | `references/02-herramientas-edicion.md` |
| Método de venta: producto, proveedor, precio, títulos, Messenger, entregas, ganadores | `references/03-metodo-de-venta.md` |
| Plan de 30 días por fases y rutina diaria | `references/04-plan-de-ejecucion.md` |
| Qué videos hacer y flujo del editor | `references/05-contenido-y-edicion.md` |

Archivos de trabajo sugeridos, en `<CARPETA_TIENDA>` (sin datos personales): `Estado de la tienda.md`, `Control diario.md` (día 1, tabla diaria y top 10), `Catalogo.md`, `Publicaciones.md` (textos, variantes de título por cuenta y guion de Messenger vigente), `Grupos.md` y `Fotos tienda\`.

---

## 1) Plan día por día
Cuando pregunten "¿qué me toca hoy?", "día N" o "empecemos":
1. Calcula el día con la fecha del día 1 del control diario.
2. Ubica la fase (1 Preparación 1–2 · 2 Prueba orgánica 3–7 · 3 Selección 8–9 · 4 Escalar 10–20 · 5 Crecer 21–30) y cruza con los pendientes del Estado.
3. Entrega la lista del día:
```
**Día N · Fase X – [nombre]**
Meta de hoy: [números: publicaciones por cuenta, grupos, videos, mensajes]
1. … (acción concreta, con cantidad)
2. …
Al cerrar: llena el control diario (te dejo la fila lista).
```
4. Fases 2–5, **rutina diaria**: mensajes (los más viejos primero) → lote de Marketplace con fotos distintas por cuenta (meta por cuenta según su calentamiento, `references/01`) y renovar las viejas (o el ciclo diario de `references/03` §5) → 5–10 grupos nuevos → 1 video (en días de entrega: "Día de entregas" o "Empacando pedidos") → pedir al proveedor lo vendido → control diario.
5. Lo que no se olvida: días 8–9 se elige el **top 10** por mensajes, ventas, vistas y guardados, y se pausa el resto. Desde el día 10 se clonan ganadores en 50–100 variantes y se ponen **500 pesos en Meta Ads** solo a ganadores validados en orgánico. Días 21–30: reinvertir utilidades por escalones; un día con pérdida es normal, lo que cuenta es el total.
6. Si el usuario da números, agrega la fila al control diario con utilidad = ingreso − costo − anuncios. Compara contra ~10% de mensajes que terminan en venta y di en una línea qué ajustar.

## 2) Publicaciones (Marketplace, grupos, página)
Precio: `costo + estampado + empaque + transporte o guía + margen` (menudeo +100 a 200 pesos sobre costo; mayoreo +10 a 60 pesos por pieza). Nunca dejes fuera envío y empaque.

Bloque por publicación, listo para copiar:
```
### Publicación [n] – [prenda] – copia [k] de [total] ([cuenta])
**Título:** [LO QUE SE BUSCA primero: tema, marca o prenda] [detalle] [beneficio]!! [emojis]
**Precio:** $___ (entrega personal) · envío: + gastos de envío
**Estado:** Nuevo / Usado – Como nuevo
**Descripción:**
[1–2 líneas de beneficio: calientita, gruesa, afelpada, calidad…] Ropa de temporada [marca].
Talla … · Color …
[Entrega según la política vigente del Estado: zonas y días]
Envíos a toda la República + gastos de envío
[Apartado vigente del Estado]
#[de lo general a lo específico]
**Etiquetas de Marketplace (3):** …
**Fotos:** 1. PORTADA: [toma completa y distinta en cada cuenta] · 2… [del juego de fotos de esa cuenta]
```
Por qué así:
- **Lo que se busca va primero en el título** ("Jeans Wrangler 32", "Chamarra hombre puffer L"): Marketplace ordena por coincidencia con la búsqueda. En varias copias cambia sinónimos, el beneficio y los emojis, pero el término buscado siempre va al inicio.
- **Cada cuenta usa su propio juego de fotos** (A, B o C), con otra portada y otro orden: si Facebook ve fotos repetidas, baja las publicaciones. La portada es la prenda completa, nunca un acercamiento al forro o a la tela.
- Nunca digas "original": usa "Ropa de temporada" + la marca. Palabras de calidad en el texto; las de precio (oferta, remate) solo en etiquetas o promociones.
- Si falta foto de una variante o una portada con la prenda puesta, haz un mockup (ver abajo).
- Grupos: de ropa y de compra-venta de tu ciudad. Unirse a 10–12 por día y publicar en más grupos cada día (bloques de 4, 20–30 min entre bloques, sin repetir grupo en 48 h).
- **Redes de la tienda**: cada prenda tiene su propio post en página + IG (Business Suite) y en TikTok (post de fotos), incluidas las vendidas ("✅ VENDIDO", sin datos del cliente). Todo lo que se publique va a las 3 redes para que se vean vivas. Fotos para IG en 4:5.

### Mockups (prenda puesta en tu ciudad)
Deben verse como **fotos reales tomadas con celular**: hiperrealistas, con texturas, sombras y luz naturales. Si se nota que es IA, el cliente desconfía.
1. **Herramienta:** Gemini → Imágenes (Nano Banana) u otro generador de imágenes con referencias.
2. **Referencias:** 2 fotos de la prenda (frente y lado/espalda) + fotos reales y actuales del lugar.
3. **Prompt** (lo que funcionó): "Candid amateur smartphone photo taken by a friend, natural unedited look…", la prenda "exactly as in the reference photos" (mismo deslavado, bolsas, costuras y desgaste), lugar exacto, luz de tarde o noche y "no readable signs, no logos, no text".
4. **Reglas:**
   - La prenda es la protagonista: ropa lisa en tono neutro, sin objetos que resalten más.
   - Sin cara: encuadre del cuello o pecho hacia abajo. Si sale la cara, recórtala.
   - En el transporte público, sin logos ni nombres de estación ni elementos inventados.
   - Lugares decentes y poco concurridos, sin basura.
   - Revisa cada imagen a detalle antes de entregarla (los tenis suelen salir con logo).
5. Guarda solo las aprobadas en `Fotos tienda\mockups\` y borra las descartadas. Facebook les pone la etiqueta "Contenido de IA".

Para crear borradores o publicar: usa el Chrome de esa cuenta, una publicación a la vez, con el ritmo de calentamiento de `references/01`. Sigue las lecciones de Marketplace de ese mismo archivo. Lleva la cuenta en el control diario.

## 3) Respuestas por Messenger o WhatsApp
Meta: contestar todo y rápido; ~10% de los chats terminan en venta.

**Revisión de mensajes**:
- Define en el Estado un horario de chequeos (por ejemplo, Messenger de las cuentas de venta a las 7 y 10 am y la bandeja de página + IG cada 2 h de 12 a 10 pm). Si lo programas con tareas recurrentes, bórralas al cerrar la sesión. Si no hay nada, termina sin texto.
- **Ahorro de tokens**: respuestas cortas, sin capturas innecesarias.
- Con un mensaje nuevo de cliente: abre solo el chat de ese cliente, avisa al usuario con un borrador y espera su "sí". Si el usuario dejó una autorización permanente en el Estado (por ejemplo, mandar los pasos 1–4 del guion si no contesta en 1 minuto), síguela. Regateo, apartado, cambios de precio o algo fuera del guion esperan al usuario.
- Dónde está cada bandeja: perfiles de venta (Marketplace, Messenger y notificaciones), página + IG (Business Suite → Mensajes y comentarios; IG Direct y Solicitudes), TikTok (`tiktok.com/messages` y Actividad → comentarios). Antes de leer, confirma la cuenta. Si un Chrome no está conectado, dilo en una línea.
- **No abras chats personales.** Si un perfil de venta trae historial personal, lee solo la lista y abre únicamente chats de Marketplace o de clientes. Los contactos excluidos van en `<CARPETA_PRIVADA>\chats_excluidos.txt` (nunca abrirlos ni citarlos).
- **Aviso por WhatsApp** (opcional, si el usuario no está en la PC): desde el WhatsApp Business de la tienda, manda al número personal del usuario (guardado en `<CARPETA_PRIVADA>`) la cuenta y red del chat, el nombre de perfil del cliente, la prenda, qué pidió y **un borrador de respuesta**. Tiene que ser una cuenta distinta a la del usuario, porque un mensaje a uno mismo no suena en el celular. En WhatsApp Web los saltos de línea van con Shift+Enter.

Usa el guion vigente de `Publicaciones.md` y avanza un paso por mensaje del cliente:
1. A "¿Sigue disponible?": "Sí 🙌 ¿qué talla buscas?" (o, si ya dijo la prenda, pregunta por la entrega).
2. Precio + entrega según la política vigente del Estado + una pregunta sobre el punto de entrega que le queda mejor.
3. En cuanto acepte el precio y diga su punto o estación, pregunta el día: "¿El día de hoy o mañana puedes, o qué día te queda bien?"
4. La hora la decide el cliente: "¿a qué hora te queda bien en [punto]?". Si ese día ya hay otra entrega y su hora se empalma, ofrécele la libre más cercana. Con su "sí", anota la entrega como confirmada (agenda en `<CARPETA_PRIVADA>`).
El apartado (según el Estado) se pide como diga la política; si solo aplica cuando el cliente regatea, menciónalo solo entonces. Los datos de pago → `[DATO DE APARTADO]` (lo pega el usuario).

Tono: corto, amable, máximo un emoji por mensaje y siempre termina con una pregunta que mueva la venta. Si el cliente está lejos, ofrece paquetería con gastos de envío según su código postal. Si regatea, defiende la calidad primero; si se baja, que sea por llevarse 2 o más. Al apartar, avisa con amabilidad que si no llega tiene 1 o 2 días más para recogerla; si no, pierde el apartado. Si pegaron varios chats, contesta cada uno por separado.

## 4) Edición de videos
Elige el video con `references/05` (prioridad: Empacando pedidos → Día de entregas POV → prenda puesta o detalle → serie "Día N vendiendo ropa desde cero"; para la serie usa capturas del proceso). Para videos de venta concretada, difumina nombre y foto del cliente en las capturas de chat.

**Cómo debe quedar el video** (fórmula probada; detalle en `references/05`):
- **Voz en off** con ElevenLabs (u otra), tono platicado y en primera persona. No clones la voz de otros creadores: usa una de la biblioteca.
- **Subtítulos solo abajo**, palabra por palabra e iguales al guion. **Arriba no va texto**, salvo datos que se ven en la toma: horas, burbujas de mensajes de cliente, cifras ("0 VENTAS").
- **Orden del cierre**: historia → "…pero aquí sigo" (con una frase personal de ánimo, si quieres) → "Sígueme si quieres aprender a crear tu página de ventas paso a paso" → "Si te gustó alguna prenda, mándame mensaje" → **al final**, el gancho del siguiente video ("¿Quieres saber qué pasó el día cinco? Acompáñame en el siguiente video"), con entonación de cierre.
- **Continuidad**: fundido de 0.25 s entre tomas, cortes de audio solo en silencios y final que se apaga en 1 s.

1. Herramientas: debe existir `%USERPROFILE%\editor-tools\ffmpeg.mjs`. Si no, corre `scripts/editor/instalar.ps1` (sin administrador).
2. Material en `%USERPROFILE%\Editor de IA\` (`Videos crudos\`, `Referencias\`, `Exports\`). Copia el crudo a `editor-tools` con nombre corto (`crudo.mp4`); nunca toques el original. Antes de editar, mira el crudo: `& node ffmpeg.mjs -i crudo.mp4 -vf "fps=1/2,scale=270:-1,tile=4x3" -frames:v 1 hoja.jpg`. Si ya trae texto quemado, mueve tus subtítulos (MarginV) o deja solo gancho y CTA.
3. Si hay referencias, analízalas (yt-dlp o `scripts/captura-videos/`) y guarda el estilo en `estilo.md` del proyecto.
4. Edita desde `%USERPROFILE%\editor-tools`:
   - `& node ffmpeg.mjs …` con argumentos en arreglo de PowerShell, salida al final, `-c:v libx264 -preset ultrafast -pix_fmt yuv420p -c:a aac`, 1080×1920.
   - Subtítulos: `node whisper.mjs video.mp4` → corrige `video.words.json` (palabras mal oídas, comas y puntos finales; UTF-8 sin BOM) → `node subs-ass.mjs video.words.json assets\subs.ass` → quema con `subtitles=subs.ass:fontsdir=.`.
   - Todo lo que use un filtro (fuentes, .ass, logos) va en `editor-tools\assets\` y se nombra sin ruta.
   - Animaciones: ASS (`\t`, `\fad`, `\move`, `\pos`), `drawtext`, `overlay`, `xfade`, `zoompan`. Arial no tiene emojis: no los pongas en el video.
   - **Videos de fotos o capturas**: usa `scripts/editor/plantilla-video-fotos.mjs` (fondo difuminado + foto con zoom o paneo, fundidos `xfade` encadenados, textos de datos, voz + subtítulos y fade final). Cambia solo `SHOTS`, `TOP`, `TOTAL`, `AUDIO` y `ASS`, y usa una carpeta `tmp_*` nueva si cambian las duraciones.
   - **Corregir una frase sin rehacer todo**: genera solo ese bloque de voz (con la oración anterior, para que suene natural), transcríbelo con Whisper y únelo cortando en silencios (`references/02`).
   - `ffmpeg.mjs` y `whisper.mjs` salen con código 1 porque escriben en stderr: lo que cuenta es la línea `OK -> archivo`.
5. Revisa 3 veces antes de entregar (márgenes, palabras contra el guion, duración ≤60 s, transiciones y final) con una hoja de cuadros: `& node ffmpeg.mjs -i final.mp4 -vf "fps=2,select='eq(n\,2)+eq(n\,9)+eq(n\,47)+eq(n\,103)',scale=360:-1,tile=4x1" -frames:v 1 revision.jpg` (n = segundo × 2). El audio no se puede escuchar: pide al usuario que lo confirme.
6. Exporta a `Exports\` (final + copia `*_small.mp4` de menos de 10 MB para subir) y entrega la ruta + texto del post con hashtags de tu ciudad y de la prenda (`#ropa<ciudad> #chamarras #jeans`…).
7. **Publica en las 3 redes**: Reel en página + IG desde Business Suite y video en TikTok Studio, con la etiqueta "Contenido generado por IA" si lleva voz o imágenes de IA. Pasos en `references/01`.

Si el usuario pide un correctivo vago ("arréglalo"), pide la captura del error y qué cambiar.
