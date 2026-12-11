# 01 · Cuentas, Chrome y conexiones

## Cuentas de la tienda
| Red | Cuenta | Notas |
|---|---|---|
| Facebook | Página de la tienda (categoría Tienda de ropa) | La administra la Cuenta 1. Marketplace no funciona en modo página |
| Instagram | Cuenta Empresa de la tienda | Vinculada a la página, con bandeja de mensajes unificada |
| TikTok | Cuenta de la tienda | Presentación de 80 caracteres como máximo |
Anota los nombres en el Estado. El correo de registro y las contraseñas van en `<CARPETA_PRIVADA>` (no aquí).

## Perfiles de FB y su Chrome
Cada perfil de venta vive en su propio perfil de Chrome con la extensión Claude in Chrome y la sesión abierta.
| Perfil | Chrome | Rol | Fotos |
|---|---|---|---|
| Cuenta 1 + página + IG + TikTok + WhatsApp Business | Principal | Cuenta 1 | Juego A |
| Cuenta 2 | propio | Cuenta 2 (perfil con historial) | Juego B |
| Cuenta 3 | propio | Cuenta 3 (perfil nuevo: calentar antes de vender) | Juego C |
| Respaldo | sin Chrome | Solo si se bloquea otra cuenta | — |
| Perfil personal del usuario | sin Chrome | **Nunca para la tienda** | — |

Cómo operar:
- `list_connected_browsers` → `select_browser` con el `deviceId`. Los nombres "Browser 1/2/3" y los `deviceId` cambian al reconectar: identifica cada Chrome por el nombre que sale en `facebook.com/me`.
- La selección de Chrome **se cambia sola** y los `tabId` cambian: después de `select_browser`, llama `tabs_context_mcp` (o ponlo como primera acción de un `browser_batch`) antes de usar una pestaña. Si sale "Tab … is not in Claude's tab group", vuelve a seleccionar.
- Si una ventana está **minimizada**, `window.innerWidth` da 0x0, las capturas fallan por tiempo y los clics no hacen nada. Pide al usuario que restaure las ventanas de Chrome. Si solo una pestaña da 0x0, es una pestaña de fondo: abre una nueva con `tabs_create_mcp` y trabaja ahí.
- WhatsApp Web: si un mensaje queda "Pendiente" con error y "Reintentar" no funciona, abre WhatsApp Web en una pestaña nueva y escribe ahí.
- En el Chrome principal: para actuar como la página, menú de cuenta → la página; para regresar, "Cambiar a <tu perfil>". **No uses "Cambiar de cuenta" en Facebook**: cierra la sesión y la otra cuenta pide contraseña.
- **Reiniciar los Chrome**: las sesiones de FB, IG, TikTok, Business Suite y WhatsApp Web sobreviven a cerrar y reabrir Chrome, y la extensión se reconecta sola en ~1–2 min. Reabre cada perfil con `Start-Process "C:\Program Files\Google\Chrome\Application\chrome.exe" -ArgumentList '--profile-directory="Default"','https://www.facebook.com/me'` (cambia `Default` por `Profile 2`, etc.). Si una sesión sí se cae, avisa al usuario: él la abre (Claude no escribe contraseñas).
- Para trabajar sin el usuario: la PC prendida, sin suspenderse y con los Chrome abiertos.

## Calentar perfiles
- **Perfil con historial**: se calienta *mientras* vende. Al iniciar cada sesión, propón el lote en una línea y espera el "sí" (por ejemplo: "¿Caliento la Cuenta 2 hoy: 4 páginas, 8 reacciones y 1 meme?"). Al final, di qué hiciste.
  - Lote diario: seguir 3–5 páginas (humor, música, fútbol, tu ciudad, ropa urbana), reaccionar a 5–10 publicaciones, ver 2–3 reels, compartir 1 meme o video y dejar 1–2 comentarios cortos y naturales.
  - Que no parezca robot: repártelo en dos momentos del día, con pausas, en otro orden y con otras páginas cada día. Nada comercial en lo que se comparte, y nunca etiquetes a nadie.
- **Perfil nuevo**: los primeros 1–2 días lo calienta el usuario desde su celular. Después, Claude sigue con el mismo lote.
- Un perfil nuevo puede ver "alcanzaste el límite diario como perfil de Facebook nuevo" sin haber publicado nada. No pulses Publicar; reintenta al día siguiente. Suele quitarse solo en unos 5 días.
- **Ritmo de Marketplace por cuenta**: 3–5 publicaciones el primer día, 8–10 el segundo y ~25 desde el cuarto, si no hay avisos. Si Facebook pide verificación o muestra una advertencia: para, avisa al usuario y no reintentes.

## Lecciones de Facebook (aprendidas al operar)
- Marketplace solo funciona como perfil, no como página.
- Formulario de artículo: al elegir la categoría, los `ref` de los campos siguientes pueden recorrerse uno. Vuelve a buscarlos con `find` después de elegirla. Las etiquetas de producto se agregan escribiendo + Enter. "Guardar borrador" está arriba, junto al título.
- **Flujo rápido de publicación**: `navigate` a `marketplace/create/item` → `read_page` interactive → `file_upload` de las fotos → título y precio → `find` de Categoría → abrir y elegir el **botón** de la categoría correcta (no el texto suelto) → Estado → `find` de los demás campos (Talla, Marca, Descripción, Etiquetas, Ubicación, "Encuentro en un lugar público") → Siguiente → captura de la vista previa → Publicar → **esperar 8 s** antes de navegar. Antes de publicar, confirma con `find` que la categoría sea la correcta.
- **Flujo en lote (1 llamada por publicación)**: un `browser_batch` por publicación con `file_upload` → javascript que define un ayudante (busca el `label` por su primera línea, da foco al campo o abre el combobox y elige la opción) → tecleo real en cada campo → Etiquetas con texto + Return → Ubicación: teclear y **clic real en la primera sugerencia** (el clic por JS no la fija y "Siguiente" queda deshabilitado) → verificar la vista previa → marcar "Encuentro en un lugar público" → Siguiente → Publicar → esperar 8 s. Revisa que haya N fotos.
- **Duplicados**: Facebook puede rechazar la 2.ª copia de una misma prenda ("No se publicó porque parece un duplicado"). Con ese aviso: parar las copias en todas las cuentas, no reintentar y preguntar al usuario.
- **Bajar precio de una publicación activa:** `marketplace/edit/?listing_id=ID` → foco en Precio, Ctrl+A, tecleo real → "Actualizar". Sale el precio anterior tachado.
- Facebook puede estar en español de España en alguna cuenta ("Suprimir foto", "Añade una foto"): busca los textos por patrón, no exactos.
- Ubicación: Facebook **recuerda la última** usada; escríbela siempre y revisa que la sugerencia sea de tu ciudad.
- **Editar publicaciones en lote**: saca los `listing_id` del menú "Más opciones para…" de cada una en `marketplace/you/selling`. Hazlo con un script en segundo plano que guarde los resultados en `window` y léelo después, para no pasarte del tiempo límite. Luego: `marketplace/edit/?listing_id=…` → cambia el `textarea` con el setter nativo + evento `input` → "Actualizar".
- En "Publicar en más lugares" deja solo Marketplace; los grupos se trabajan aparte.
- Grupos: al pulsar "Unirte", si el botón cambia a "Ir", ya estás dentro. Para unirse en lote: buscar `facebook.com/groups/search/groups/?q=bazar%20ropa%20<zona>`, sacar con JS nombre, miembros e ID de cada tarjeta y hacer clic en "Unirte" de las elegidas (3.5 s entre una y otra; si sale un diálogo de preguntas, cerrarlo y saltar ese grupo).
- **Publicar en un grupo**: `groups/<ID>` → interceptor de `HTMLInputElement.prototype.click` → clic por JS en "Escribe algo..." → esperar 4–6 s → foco al `[role=dialog] [contenteditable=true]` **visible** + tecleo real → clic en `[aria-label="Foto/video"]` → `find` file-input → `file_upload` → verificar las fotos → "Publicar". Algunos grupos lo mandan a revisión del admin.
- Si bajas el precio de un borrador, Facebook muestra el anterior tachado. Mejor borra el borrador y crea uno nuevo.
- La lista "Tus publicaciones" carga más al bajar: llega hasta el final antes de decir que algo no existe.
- Las ventanas de chat de Messenger tapan botones: pide al usuario que las cierre.
- Grupos: 10–12 nuevos por día por cuenta, solo de ropa y de compra-venta (nada de autos, casas ni celulares).
- Las publicaciones viejas que no son de ropa se quitan de las cuentas de venta, para que el perfil se vea como tienda.

## Publicar en página + IG + TikTok
Todo se hace en el Chrome principal. `file_upload` acepta **menos de 10 MB por llamada**: los videos se suben como `*_small.mp4`.
- **Antes de cualquier "Agregar…" en Business Suite**: intercepta con javascript_tool `HTMLInputElement.prototype.click` (si es `type=file`, lo agrega al DOM y no abre el selector de Windows). Después, `find` "file input" + `file_upload`. Repítelo en cada página nueva.
- **Texto en Business Suite y TikTok: siempre con tecleo real** (`computer type` por línea + `Enter`; hashtags al final, luego `Escape`). `execCommand('insertText')` revuelve el texto con el autocompletado de hashtags.
- **Post de fotos (página + IG a la vez)**: Business Suite → Crear publicación (`business.facebook.com/latest/composer/`) → interceptor → "Agregar foto/video" → subir 3–4 fotos **4:5** (IG rechaza 3:4) → texto → "Publicar". Espera ~15 s antes de navegar.
- **Reel (página + IG)**: Business Suite → "Crear reel" → interceptor → "Agregar video" → subir. El cuadro de **texto** queda en el paso **Crear**, bajo la portada. **No edites el audio** (si se edita, el reel sale solo en FB). En **Compartir**: desmarca "Subtítulos" automáticos si el video ya los trae → "Compartir".
- **TikTok Studio** (`tiktok.com/tiktokstudio/upload`): pestaña Vídeos o Fotos → `find` "file input" → `file_upload` → título y descripción → "Mostrar más" → activar **"Contenido generado por IA"** si lleva voz o imágenes de IA → "Publicar". "Contenido en revisión" es normal al inicio.
- Comprobar en `business.facebook.com/latest/content_calendar`: cada post con íconos de FB e IG.

## Conectores y herramientas
| Herramienta | Uso | Notas |
|---|---|---|
| **Claude in Chrome** | Los Chrome de arriba | Medio principal para FB, IG, TikTok, Gemini y ElevenLabs |
| Gemini / Nano Banana | Web | Fotos de producto y mockups |
| ElevenLabs | Web | Voz en off. El plan gratis **no da licencia comercial**: revisa los términos |
| Canva / CapCut (celular) | — | Ediciones rápidas |

**ElevenLabs (flujo probado)**: text-to-speech → elige la voz → pega el guion con javascript_tool (`[contenteditable=true]` visible, `focus`, `execCommand('selectAll')` + `execCommand('insertText', false, texto)`; el tecleo largo congela la página) → confirma el contador de caracteres → "Generar" → descarga. Si salen 2 generaciones, transcribe ambas con Whisper y quédate con la más clara.

## Privacidad
- **Local** (`<CARPETA_PRIVADA>`): contraseñas, correos, teléfonos, contactos, proveedores, agenda de entregas y chats excluidos.
- **Carpeta de trabajo** (`<CARPETA_TIENDA>`): planes, estado y documentos sin datos personales.
- Nunca pongas datos personales en URLs ni los mandes a servicios externos.
