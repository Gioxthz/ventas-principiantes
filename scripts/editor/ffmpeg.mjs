// FFmpeg en WASM (no lo bloquea el Control inteligente de aplicaciones de Windows).
// Uso:  node ffmpeg.mjs <args de ffmpeg...>
// Archivos existentes en los argumentos se copian al FS virtual; el último argumento
// (y cualquier otro con extensión que no exista) se trata como salida y se escribe de vuelta.
import pkg from '@ffmpeg.wasm/main';
import fs from 'node:fs';
import path from 'node:path';
const { FFmpeg } = pkg;

const args = process.argv.slice(2);
if (!args.length) { console.log('uso: node ffmpeg.mjs -i entrada.mp4 ... salida.mp4'); process.exit(1); }

const ffmpeg = await FFmpeg.create({
  core: '@ffmpeg.wasm/core-st',
  log: true,
  logger: (level, ...msg) => { if (process.env.FFLOG === '1' || level === 'error') console.error(...msg); },
});

// Recursos usados dentro de filtros (fuentes, .ass, logos): todo lo que esté en ./assets
// del directorio actual o junto a este script se copia al FS virtual con su nombre.
for (const dir of [path.join(process.cwd(), 'assets'), path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), 'assets')]) {
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isFile()) { try { ffmpeg.fs.writeFile(f, fs.readFileSync(p)); } catch {} }
  }
}

const mapped = [];
const outputs = [];
let n = 0;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  const prev = args[i - 1];
  const looksFile = !a.startsWith('-') && /\.[a-z0-9]{2,4}$/i.test(a) && !/[=]/.test(a) && prev !== '-f';
  if (looksFile && fs.existsSync(a) && fs.statSync(a).isFile() && i !== args.length - 1) {
    const v = `in${n++}${path.extname(a)}`;
    ffmpeg.fs.writeFile(v, fs.readFileSync(a));
    mapped.push(v);
  } else if (looksFile && (i === args.length - 1 || !fs.existsSync(a))) {
    const v = `out${outputs.length}${path.extname(a)}`;
    outputs.push([v, a]);
    mapped.push(v);
  } else {
    mapped.push(a);
  }
}
await ffmpeg.run(...mapped);
for (const [v, real] of outputs) {
  try { fs.writeFileSync(real, ffmpeg.fs.readFile(v)); console.log('OK ->', real); }
  catch { console.error('no se generó', real); process.exitCode = 1; }
}
process.exit();
