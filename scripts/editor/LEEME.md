# Editor de video con IA – herramientas (versión compatible con el Control inteligente de aplicaciones)

Windows bloquea los .exe sin firma. Estas son las versiones que SÍ corren en esta PC:

| Función | Herramienta | Comando |
|---|---|---|
| Cortar, unir, textos, subtítulos, música, 9:16 | FFmpeg en WASM (Node) | `node ffmpeg.mjs <args de ffmpeg>` |
| Subtítulos de la voz (con tiempos por palabra) | Whisper vía transformers.js + onnxruntime (Microsoft) | `node whisper.mjs video.mp4` → `video.srt` y `video.words.json` |
| Subtítulos estilo reel (1 palabra, amarillo) | Script propio | `node subs-ass.mjs video.words.json assets\subs.ass [colorHex] [tamaño]` |
| Bajar videos de referencia | yt-dlp con Python oficial | `%LOCALAPPDATA%\Programs\Python\Python312\python.exe -m yt_dlp <url>` |

Notas:
- Ejecutar los comandos desde `%USERPROFILE%\editor-tools`. Todo lo que se use DENTRO de un filtro (fuentes .ttf, .ass, logos) va en `assets\` y se referencia solo por nombre (`subtitles=subs.ass:fontsdir=.`).
- FFmpeg WASM es más lento que el nativo (1 hilo), pero suficiente para reels de menos de 60 s. Codificar con `-c:v libx264 -preset ultrafast -pix_fmt yuv420p`.
- `sharp` de transformers.js está reemplazado por un stub (`stubs\sharp`) porque Windows lo bloquea. Si se reinstala `@huggingface/transformers`, volver a copiar `stubs\sharp` a `node_modules\@huggingface\transformers\node_modules\sharp`.
- Remotion no funciona (Windows bloquea su esbuild). Las animaciones de texto se hacen con ASS (`\t`, `\fad`, `\move`) y filtros de FFmpeg (`drawtext`, `overlay`, `xfade`, `zoompan`).
- Carpeta de proyectos: `%USERPROFILE%\Editor de IA\` → `Videos crudos\`, `Referencias\`, `Exports\`.

Probado el 2026-11-21: `e2e.mp4` = video vertical 1080×1920 + audio + subtítulos de una palabra generados por Whisper.
