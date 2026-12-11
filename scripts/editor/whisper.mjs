// Whisper (transformers.js + onnxruntime firmado de Microsoft) — subtítulos sin torch.
// Uso: node whisper.mjs <video|audio> [modelo] [idioma]
//   modelo por defecto: onnx-community/whisper-base_timestamped
// Salida junto al archivo: <nombre>.srt (frases), <nombre>.words.json (palabra por palabra)
import pkg from '@ffmpeg.wasm/main';
import { pipeline } from '@huggingface/transformers';
import fs from 'node:fs';
import path from 'node:path';
const { FFmpeg } = pkg;

// Para tiempos por palabra el modelo debe ser una variante "_timestamped".
const [input, model = 'onnx-community/whisper-base_timestamped', language = 'spanish'] = process.argv.slice(2);
if (!input || !fs.existsSync(input)) { console.log('uso: node whisper.mjs <video|audio> [modelo] [idioma]'); process.exit(1); }

// 1) Audio a PCM float32 mono 16 kHz con ffmpeg.wasm
const ff = await FFmpeg.create({ core: '@ffmpeg.wasm/core-st', log: false });
const ext = path.extname(input) || '.mp4';
ff.fs.writeFile('in' + ext, fs.readFileSync(input));
await ff.run('-i', 'in' + ext, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', 'audio.raw');
const raw = ff.fs.readFile('audio.raw');
const audio = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
console.error(`audio: ${(audio.length / 16000).toFixed(1)} s`);

// 2) Transcribir
const asr = await pipeline('automatic-speech-recognition', model, { dtype: 'q8' });
const out = await asr(audio, { language, task: 'transcribe', return_timestamps: 'word', chunk_length_s: 30, stride_length_s: 5 });

const words = (out.chunks || []).map(c => ({ text: c.text.trim(), start: c.timestamp[0], end: c.timestamp[1] ?? c.timestamp[0] + 0.3 }));
const base = input.replace(/\.[^.]+$/, '');
fs.writeFileSync(base + '.words.json', JSON.stringify({ text: out.text.trim(), words }, null, 2));

// 3) SRT por frases de ~5 palabras
const t = s => { const ms = Math.round(s * 1000); const h = String(Math.floor(ms / 3600000)).padStart(2, '0'); const m = String(Math.floor(ms / 60000) % 60).padStart(2, '0'); const ss = String(Math.floor(ms / 1000) % 60).padStart(2, '0'); return `${h}:${m}:${ss},${String(ms % 1000).padStart(3, '0')}`; };
let srt = '', i = 0;
for (let k = 0; k < words.length; k += 5) {
  const g = words.slice(k, k + 5);
  srt += `${++i}\n${t(g[0].start)} --> ${t(g[g.length - 1].end)}\n${g.map(w => w.text).join(' ')}\n\n`;
}
fs.writeFileSync(base + '.srt', srt);
console.log(out.text.trim());
console.error('OK ->', base + '.srt', '|', base + '.words.json');
process.exit();
