# 02 · Herramientas de edición

Si tu PC tiene activado el **Control inteligente de aplicaciones** de Windows, que bloquea los `.exe` y `.dll` sin firma: ffmpeg y yt-dlp de winget, torch, el Python de uv y el esbuild de Remotion. No lo desactives: usa estas alternativas, que sí corren con él activo:

| Función | Herramienta que funciona | Comando (desde `%USERPROFILE%\editor-tools`) |
|---|---|---|
| Cortar, unir, 9:16, textos, subtítulos, música, transiciones | **FFmpeg WASM** (`@ffmpeg.wasm/core-st` en Node) | `node ffmpeg.mjs <args de ffmpeg>` |
| Subtítulos de la voz con tiempo por palabra | **Whisper** con transformers.js y onnxruntime de Microsoft. Modelo `onnx-community/whisper-base_timestamped` | `node whisper.mjs video.mp4` → `video.srt` + `video.words.json` |
| Subtítulos estilo reel (1 palabra, amarillo, con animación) | `subs-ass.mjs` | `node subs-ass.mjs video.words.json assets\subs.ass [colorHex] [tamaño]` |
| Bajar videos de referencia | **yt-dlp** con el Python oficial firmado | `"%LOCALAPPDATA%\Programs\Python\Python312\python.exe" -m yt_dlp <url>` |
| Animaciones | ❌ Remotion bloqueado → usar ASS (`\t`, `\fad`, `\move`) y filtros `drawtext`, `overlay`, `xfade`, `zoompan`, `concat` | — |

## Instalar o reparar
Ejecutar `scripts\editor\instalar.ps1` (de esta skill). No necesita administrador. Hace lo siguiente:
1. Node.js LTS portable en `%LOCALAPPDATA%\Programs\nodejs`, agregado al PATH del usuario.
2. Python 3.12 oficial por usuario, con winget `--scope user`, y luego `pip install --user yt-dlp`.
3. Copia los scripts a `%USERPROFILE%\editor-tools` y hace `npm install`.
4. Reemplaza `sharp` (bloqueado por Windows) con un stub. Es obligatorio después de cada `npm install`.
5. Copia Arial a `assets\`.
6. Crea `%USERPROFILE%\Editor de IA\` con las carpetas `Videos crudos\`, `Referencias\` y `Exports\`.

## Reglas de uso (aprendidas al probar)
- Todo lo que se use **dentro de un filtro** (fuentes .ttf, .ass, logos .png) va en `editor-tools\assets\` y se nombra sin ruta: `-vf subtitles=subs.ass:fontsdir=.`.
- Llamar a Node desde PowerShell con un **arreglo de argumentos** (`& node @args`), no con `cmd /c`, porque cmd rompe `&` y `'`.
- El archivo de salida es el **último argumento**.
- Codificar con `-c:v libx264 -preset ultrafast -pix_fmt yuv420p -c:a aac`. El WASM usa un solo hilo y es lento, pero alcanza para reels de 60 s o menos.
- Whisper confunde algunas palabras (ej. "línea dos" → "Line 2"). Revisar `words.json` antes de quemar los subtítulos.
- Para dar tono cálido usa `eq=gamma_r=1.04:gamma_b=0.96`; `colorbalance` aclara la imagen de más.
- `ffmpeg.mjs` (WASM) copia al FS virtual **cada argumento que sea un archivo existente** (rutas absolutas, también de carpetas sincronizadas en la nube) y escribe el último argumento como salida. Ojo: un nombre suelto que **no exista en la carpeta actual** se toma como salida y la entrada queda vacía; pasa siempre rutas completas a las entradas. Lo que usan los filtros (.ass, fuentes, logos) se carga solo desde `editor-tools\assets\`. No acepta patrones de secuencia en subcarpetas (`hoja/%02d.jpg` tumba Node).
- En PowerShell las variables **no distinguen mayúsculas**: `$T` y `$t` (o `$A` y `$a`) son la misma. Usa nombres distintos (`$vf`, `$tk`, `$argsF`).
- **Hoja de contacto de fotos**: con `System.Drawing` (no con ffmpeg). Convierte todo a `[int]` y dibuja con `New-Object System.Drawing.Rectangle($x,$y,$w,$h)`; con números decimales, `DrawImage` elige otra sobrecarga y encima las fotos. Guarda con un nombre nuevo cada vez (Read puede mostrar la versión anterior).
- **Variantes de foto para no repetir** (ciclo diario y copias entre cuentas): recorte de 88–94% con otro desplazamiento + ajuste leve de color (`eq=brightness/saturation/gamma`) + reescalar a otro ancho. `hflip` (espejo) solo en fotos **sin texto, etiquetas ni logo** (chamarras lisas, mockups); nunca en fotos que lleven el logo de la tienda ni en etiquetas o parches. Revisa siempre la hoja antes de subir.

## Recetas probadas
- **Subtítulos iguales al guion**: Whisper escribe números como dígitos ("Día 1") y a veces junta o separa palabras ("tan tito"). Arregla primero lo que cambie el número de palabras (une o separa) y, si el total coincide con el guion, reemplaza cada `text` por la palabra del guion en el mismo orden, quitando comas y puntos finales y dejando `¿` y `?`. Luego `subs-ass.mjs`.
- **Unir o reordenar audio sin regenerar**: busca silencios con RMS sobre el PCM (`-ac 1 -ar 16000 -f s16le`, ventanas de 30 ms, el punto más bajo entre dos palabras) y corta ahí con `atrim` + `asetpts=PTS-STARTPTS` + `afade` de 20–30 ms en cada borde, `apad=pad_dur=0.35` para pausas y `concat=n=…:v=0:a=1`. Reubica los tiempos de `words.json` sumando el desfase de cada bloque.
- **Fundidos entre tomas**: alarga cada toma (menos la última) 0.25 s y encadena `[0:v][1:v]xfade=transition=fade:duration=0.25:offset=<inicio toma 1>[x1];[x1][2:v]xfade…`, con todas las tomas como entradas (23 entradas funcionan). Final suave: `fade=t=out:st=<total-1>:d=1` y `afade=t=out` con lo mismo, más 1–1.2 s de cola después de la última palabra.
- **Copia para subir (<10 MB)**: `-c:v libx264 -preset veryfast -b:v 1150k -maxrate 1400k -bufsize 2800k -c:a aac -b:a 128k -movflags +faststart` (55 s ≈ 8.2 MB, ~6 min).
- **Fotos 4:5 para IG**: `-vf "crop=iw:'min(ih,trunc(iw*1.25/2)*2)',scale='min(1440,iw)':-2" -q:v 3` → `Fotos tienda\redes_4x5\`.
- **¿Voz de hombre o de mujer en una referencia?**: estima el tono con autocorrelación sobre el PCM (~85–180 Hz = hombre; ~165–255 Hz = mujer).

## Prueba rápida (debe terminar con 3 "OK")
```powershell
cd %USERPROFILE%\editor-tools
& node ffmpeg.mjs -f lavfi -i testsrc=duration=1:size=360x640 -pix_fmt yuv420p v1.mp4
& node whisper.mjs prueba.wav
& node subs-ass.mjs prueba.words.json assets\subs.ass
```
Ejemplo completo (video + audio + subtítulos de una palabra):
```powershell
& node ffmpeg.mjs -i crudo.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,subtitles=subs.ass:fontsdir=." -c:v libx264 -preset ultrafast -pix_fmt yuv420p -c:a aac final.mp4
```
